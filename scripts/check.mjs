import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join, relative, resolve } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = file => readFile(join(root, file), 'utf8')
const json = async file => JSON.parse(await read(file))
const { skills } = await json('catalog.json')
const names = (await readdir(join(root, 'skills'))).sort()
assert.deepEqual(skills.map(s => s.name).sort(), names, 'Keep catalog and installed skills in sync')
const index = await read('README.md')
for (const item of skills) {
  const { name, path, title, description, category, requirements, portable } = item
  assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert(name.length <= 64)
  assert.equal(path, 'skills/' + name + '/SKILL.md')
  assert(index.includes('](' + path + ')'), 'No README entry for ' + name)
  assert([title, description, category].every(s => typeof s === 'string' && s.trim()), path)
  assert(Array.isArray(requirements) && requirements.length && requirements.every(r => typeof r === 'string' && r.trim()), path)
  assert.equal(typeof portable, 'boolean')
  const text = (await read(path)).replaceAll('\r\n', '\n')
  const header = '---\nname: ' + name + '\ndescription: ' + JSON.stringify(description) + '\n---\n'
  assert(text.startsWith(header), 'Update catalog or frontmatter for ' + name)
  const body = text.slice(header.length).trim()
  assert(body.startsWith('# ' + title + '\n'), 'Title mismatch for ' + name)
  if (portable) {
    assert(body.length <= 4000, name + ' exceeds the Disco personal skill limit')
    assert.deepEqual(await readdir(join(root, 'skills', name)), ['SKILL.md'], 'Check dependencies of ' + name)
  }
}
const { $schema, ...plugin } = await json('plugin.json')
assert.equal(plugin.name, 'disco')
const { privacyPolicyUrl, ...claude } = await json('.claude-plugin/plugin.json')
assert.equal(new URL(privacyPolicyUrl).protocol, 'https:')
assert.deepEqual(claude, plugin)
assert.deepEqual(await json('.cursor-plugin/plugin.json'), { ...plugin, skills: './skills/' })
for (const path of ['.agents/plugins/marketplace.json', '.claude-plugin/marketplace.json']) {
  const market = await json(path)
  assert.equal(market.name, 'disco-plugins')
  assert.deepEqual(market.plugins.map(p => p.name), [plugin.name])
  assert.deepEqual(market.plugins[0].source, path.startsWith('.agents/') ? { source: 'local', path: './' } : './')
}

// A skill's supporting files and examples must survive packaging into an independent checkout.
async function checkLinks(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name === '.git') continue
    const file = join(folder, entry.name)
    if (entry.isDirectory()) await checkLinks(file)
    if (!entry.name.endsWith('.md')) continue
    for (const [, href] of (await readFile(file, 'utf8')).matchAll(/\]\(([^)]+)\)/g)) {
      if (href.startsWith('https://') || href.startsWith('#')) continue
      const target = resolve(dirname(file), href.split('#')[0])
      assert(!relative(root, target).startsWith('..') && await stat(target), 'Bad local link in ' + entry.name)
    }
  }
}
await checkLinks(root)
console.log('Disco', plugin.version, '·', names.length, 'skills ·', skills.filter(s => s.portable).length, 'portable · client manifests and local links agree')
