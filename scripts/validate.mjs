#!/usr/bin/env node
// Fail if khayyam.yaml is malformed or if generated artifacts are stale.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadSource, manifestFromAudio, quatrainsFromYaml } from './lib.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const readJson = async (rel) => JSON.parse(await readFile(join(root, rel), 'utf8'))

const expected = quatrainsFromYaml(await loadSource(root))
assert.deepEqual(await readJson('khayyam.json'), expected, 'khayyam.json is stale; run npm run build')

assert.deepEqual(await readJson('audio/manifest.json'), await manifestFromAudio(root),
  'audio/manifest.json is stale; run npm run build')

const metadata = await readJson('metadata.json')
for (const key of ['title', 'author', 'compiledBy', 'sourceIsbn', 'textLicense', 'codeLicense']) {
  assert.ok(metadata[key], `metadata.json: missing ${key}`)
}

console.log(`ok: ${expected.length} quatrains, generated artifacts in sync`)
