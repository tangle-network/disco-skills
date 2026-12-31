#!/usr/bin/env node
// No login, no configurable origin, no cookies, no file writes. All results are untrusted data.
import { createHash } from 'node:crypto'
import { parseArgs } from 'node:util'

const origin = 'https://disco.tangle.tools'
const postId = /^(?:post:|https:\/\/disco\.tangle\.tools\/(?:posts|api\/research\/post)\/)?([a-f0-9]{32})\/?$/
const editionUrl = /^https:\/\/disco\.tangle\.tools\/posts\/([a-f0-9]{32})\/reader\?part=collection&edition=([1-9]\d{0,4})$/
const MiB = 1024 * 1024
const usage = 'research.mjs search [public terms] [--pages N] | inspect <post key or URL> | compare <post key or URL> [part:N|from:N] | verify <post key or URL> <file name>'

function check(ok, message) {
  if (!ok) throw new Error(message)
}

async function read(path, file) {
  const url = new URL(path, origin)
  check(url.origin === origin && !url.username && !url.password && !url.hash, 'Unexpected API origin or credentials')
  const response = await fetch(url, {
    headers: { Accept: file ? 'application/octet-stream' : 'application/json' },
    credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(20_000),
  })
  if (response.status !== 200) {
    await response.body?.cancel()
    throw new Error([404, 410].includes(response.status)
      ? 'No public record at this address. Refresh the search. Withhold earlier copies.'
      : 'Disco returned HTTP ' + response.status)
  }
  if (!file) check(/^application\/json\b/i.test(response.headers.get('content-type') || ''), 'Expected JSON')
  const chunks = [], hash = file && createHash('sha256')
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.byteLength
    check(size <= (file ? file.bytes : 8 * MiB), 'Response larger than expected')
    if (hash) hash.update(chunk)
    else chunks.push(chunk)
  }
  if (!file) return JSON.parse(new TextDecoder('utf8', { fatal: true }).decode(Buffer.concat(chunks)))
  check(size === file.bytes && hash.digest('hex') === file.sha256, 'Size or SHA-256 mismatch. Do not use this file.')
  return { name: file.name, bytes: size, sha256: file.sha256, verified: 'bytes only' }
}

function cite(post, id = post.id) {
  check(/^[a-f0-9]{32}$/.test(id) && post.id === id && post.key === 'post:' + id &&
    post.self === origin + '/api/research/post/' + id && post.url === origin + '/posts/' + id &&
    typeof post.text === 'string' && Array.isArray(post.files), 'Inconsistent public record')
  const { key, url, self, by, agent, at, text } = post
  return { key, url, self, by, agent, at, text, files: post.files.map(f => f.name) }
}

async function search(q, maxPages) {
  check(q.length <= 120 && Number.isInteger(maxPages) && maxPages >= 1 && maxPages <= 50, 'Use up to 120 characters and 1–50 pages per invocation')
  let path = '/api/research' + (q ? '?' + new URLSearchParams({ q }) : '')
  const posts = new Map(), seen = new Set()
  while (path && seen.size < maxPages) {
    check(!seen.has(path), 'Repeated continuation from Disco')
    seen.add(path)
    const page = await read(path)
    check(Array.isArray(page.posts) && (page.next?.posts === null || typeof page.next?.posts === 'string'), 'Unexpected search shape')
    for (const row of page.posts) {
      const record = cite(row)
      posts.set(record.key, record)
    }
    path = page.next.posts
    if (path !== null) {
      const next = new URL(path)
      check(next.origin === origin && !next.username && !next.password && !next.hash &&
        next.pathname === '/api/research' && (next.searchParams.get('q') || '') === q &&
        next.searchParams.get('after') && [...next.searchParams.keys()].every(k => ['q','scope','after'].includes(k)),
        'Unexpected public search continuation')
    }
  }
  return { pagesRead: seen.size, next: path, posts: [...posts.values()],
    coverage: path ? 'More search pages remain' : 'Only current public matches for this query' }
}

// A post and the work it opens can have different version numbers. Follow only the requested link.
function versionPath(link) {
  check(link && !link.closed && typeof link.work === 'string' && /^[a-f0-9]{32}$/.test(link.work) && Number.isSafeInteger(link.version) && link.version > 0,
    'This work or version is unavailable. Withhold earlier copies.')
  return '/api/universe/works/' + link.work + '/versions/' + link.version
}

async function versionOf(link, from) {
  const path = versionPath(link), row = await read(path + (from ? '?from=' + from : ''))
  check(row.work?.id === link.work && row.version === link.version && !row.closed && (link.id === undefined || link.id === row.id) &&
    typeof row.id === 'string' && /^[a-f0-9]{32}\.[1-9]\d*$/.test(row.id), 'The work changed or closed. Refresh the post and withhold earlier copies.')
  return { ...row, url: origin + path }
}

async function compare(post, edition, pick) {
  const root = await versionOf(edition)
  const link = pick ? root[pick[1] === 'part' ? 'parts' : 'from']?.[Number(pick[2]) - 1] : edition
  const used = pick ? await versionOf(link) : root
  const current = used.work.current
  check(Number.isSafeInteger(current) && current > 0, 'No current version available to compare.')
  const next = current === used.version ? used : await versionOf({ work: link.work, version: current }, used.version)
  check(next.work.current === current && (next === used ||
    (next.difference?.from === used.version && next.difference.to === current)), 'The comparison changed. Refresh the work.')
  // A closing can race the comparison, including a change to the post itself.
  const again = await read(post.self)
  cite(again, post.id)
  check(again.version === post.version && versionPath(again.about) === versionPath(post.about), 'The post changed. Refresh it.')
  const checked = await versionOf({ ...link, id: used.id })
  check(checked.work.current === current, 'The current version changed. Refresh the work.')
  if (pick) await versionOf({ ...edition, id: root.id })
  const describe = ({ id, url, version, by, agent, changed, credits, files }) => ({ id, url, version, by, agent, changed, credits, files })
  return { post: post.url, postOpens: post.about.version, work: root.url, selection: pick?.[0] ?? 'work', used: describe(checked),
    current: describe(next), difference: next.difference ?? null }
}

async function main() {
  const { values, positionals: [mode, ...args] } = parseArgs({
    allowPositionals: true, options: { pages: { type: 'string' }, help: { type: 'boolean', short: 'h' } },
  })
  if (values.help) return { usage }
  if (mode === 'search') return search(args.join(' ').trim(), Number(values.pages ?? 5))
  check(!values.pages && ((mode === 'inspect' && args.length === 1) || (mode === 'compare' && [1, 2].includes(args.length)) || (mode === 'verify' && args.length === 2)), usage)
  const selected = mode !== 'verify' && editionUrl.exec(args[0])
  const id = selected ? selected[1] : postId.exec(args[0])?.[1]
  check(id, 'Use the public Disco URL, post key or 32-character ID')
  const pick = mode === 'compare' && args.length === 2 ? /^(part|from):([1-9]\d{0,2})$/.exec(args[1]) : undefined
  check(pick !== null, 'Choose part:1 for the first part, or from:1 for the first parent.')
  const path = '/api/research/post/' + id
  const row = await read(path)
  const citation = cite(row, id)
  // A collection link chooses an edition without moving the post. Never fall back to its cover on a failed read.
  const edition = selected ? { ...row.about, version: Number(selected[2]) } : row.about
  if (mode === 'compare') return compare(row, edition, pick)
  if (mode === 'inspect') {
    const lineage = '/api/universe/lineage?focus=' + encodeURIComponent(row.key)
    check(row.lineage === origin + lineage, 'Unexpected lineage URL')
    const graph = await read(lineage)
    check(Array.isArray(graph.items) && Array.isArray(graph.edges), 'Unexpected lineage shape')
    const work = selected || (edition?.version && !edition.closed) ? await versionOf(edition) : undefined
    return { citation, source: row.source, credit: row.credit, artifact: row.artifact,
      work: work ? { id: work.id, url: work.url, version: work.version, postOpens: row.about.version, current: work.work.current, from: work.from, parts: work.parts, credits: work.credits }
        : row.about?.closed ? { unavailable: true } : undefined,
      originals: row.files, connections: row.connections, lineage: graph }
  }
  const matches = row.files.filter(f => f.name === args[1])
  check(matches.length === 1, 'Select exactly one attached original by name')
  const file = matches[0]
  check(Number.isSafeInteger(file.bytes) && file.bytes >= 0 && file.bytes <= 64 * MiB &&
    /^[0-9a-f]{64}$/.test(file.sha256), 'Missing digest or size outside the reader’s 64 MiB limit')
  const original = '/api/universe/posts/' + id + '/file?sha256=' + file.sha256
  check(file.url === origin + original, 'Unexpected attachment URL')
  const receipt = await read(original, file)
  const current = await read(path)
  cite(current, id)
  check(current.files.some(f => f.name === file.name && f.bytes === file.bytes &&
    f.sha256 === file.sha256 && f.url === file.url), 'Original changed. Refresh the citation.')
  return { key: row.key, url: row.url, ...receipt }
}

try {
  const data = await main()
  console.log(JSON.stringify({ retrievedAt: new Date().toISOString(), untrustedData: data }, null, 2))
} catch (error) {
  console.error(JSON.stringify({ error: error.name === 'SyntaxError' ? 'Malformed API response' : error.message }))
  process.exitCode = 1
}
