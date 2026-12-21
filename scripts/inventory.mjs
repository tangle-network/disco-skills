// Read Git metadata only. No checkout, execution, or transfer of community skill bodies.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'

const { values: { from } } = parseArgs({ options: { from: { type: 'string' } } })
const sources = [
  ['cursor/plugins', '6e5454d3122958dd6a90e7299668a37cf2440ec3', 'pstack/skills/'],
  ['scenario-labs/skills', '208936255772598e9e64f83a5f6873ea882c474f'],
  ['DannyMac180/skills', 'a2d3ed4bec23a5ca2fb32507a192416cb799d20d'],
  ['anthropics/skills', 'c82f95bc9d46711013adb11f692bcd915f559ce0'],
  ['lawve-ai/awesome-legal-skills', '8923667249789d69c14bb418fa3fdaee4cfd2923'],
  ['anthropics/claude-for-legal', '4a6c651889c97cc9140580363c73e0eb17379c2b'],
]
const report = await readFile(new URL('../docs/influences.md', import.meta.url), 'utf8')

async function fetchTree(repo, sha) {
  if (from) return JSON.parse(await readFile(join(from, repo.replace('/', '_') + '.json'), 'utf8'))
  const url = 'https://api.github.com/repos/' + repo + '/git/trees/' + sha + '?recursive=1'
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30_000) })
  if (!response.ok) throw new Error(repo + ' returned ' + response.status)
  return response.json()
}

function entries(tree, prefix) {
  return tree.filter(f => f.type === 'blob' && f.path.startsWith(prefix) && f.path.endsWith('/SKILL.md'))
}
const byName = files => new Map(files.map(f => [f.path.split('/').at(-2), f.sha]))
const counts = []
const blobs = new Map()
for (const [repo, sha, prefix = ''] of sources) {
  const { tree, sha: resolved, truncated } = await fetchTree(repo, sha)
  assert.equal(resolved, sha, 'Unexpected revision for ' + repo)
  assert.equal(truncated, false, 'Incomplete tree for ' + repo)
  const files = entries(tree, prefix)
  const hashes = new Set(files.map(f => f.sha))
  const names = byName(files)
  blobs.set(repo, hashes)
  const citations = report.split('https://github.com/' + repo + '/blob/').slice(1)
  assert.ok(citations.length, 'Missing reviewed method for ' + repo)
  for (const citation of citations) {
    const path = citation.split(')')[0]
    assert(tree.some(f => sha + '/' + f.path === path && f.type === 'blob'), 'Missing cited file ' + path)
  }
  counts.push({ repo, paths: files.length, contents: hashes.size, names: names.size, reviewedLinks: citations.length })
  if (repo === 'cursor/plugins') {
    const port = byName(entries(tree, 'harness/pstack/claude-code/skills/'))
    const shared = [...port.keys()].filter(k => names.has(k))
    console.log('pstack shared names / identical files', shared.length, shared.filter(k => names.get(k) === port.get(k)).length)
  }
}
console.table(counts)
const legal = blobs.get('anthropics/claude-for-legal')
const index = blobs.get('lawve-ai/awesome-legal-skills')
console.log('Anthropic Legal contents also present in the Lawve collection', [...legal].filter(h => index.has(h)).length)
for (const row of counts) {
  const sha = sources.find(([repo]) => repo === row.repo)[1]
  assert(report.split('\n').some(s => s.includes('/' + row.repo + '/tree/' + sha) && s.endsWith('| ' + row.paths + ' | ' + row.contents + ' |')),
    'Review the published counts for ' + row.repo)
}
