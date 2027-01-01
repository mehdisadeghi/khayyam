import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync, existsSync } from 'node:fs'
import { test } from 'node:test'
import khayyam, { quatrains, byId, legacy, metadata } from '../index.mjs'

const require = createRequire(import.meta.url)

test('ESM default export is the quatrains array', () => {
  assert.equal(khayyam, quatrains)
  assert.equal(quatrains.length, 106)
})

test('every quatrain has sequential id, 4 non-empty lines and an audio path', () => {
  quatrains.forEach((q, i) => {
    assert.equal(q.id, i + 1)
    assert.equal(q.lines.length, 4)
    assert.ok(q.lines.every((line) => typeof line === 'string' && line.trim() !== ''))
    assert.equal(q.audio, `audio/Q${String(q.id).padStart(3, '0')}.ogg`)
    assert.ok(existsSync(new URL(`../${q.audio}`, import.meta.url)))
  })
})

test('byId matches quatrains by number', () => {
  assert.equal(byId[1], quatrains[0])
  assert.equal(byId[106], quatrains[105])
})

test('legacy preserves the pre-2.0 array-of-lines shape', () => {
  assert.deepEqual(legacy, quatrains.map((q) => q.lines))
})

test('metadata separates text and code licenses', () => {
  assert.equal(metadata.textLicense, 'CC-BY-4.0')
  assert.equal(metadata.codeLicense, 'MIT')
})

test('CJS entry exposes the same data', () => {
  const cjs = require('../index.js')
  assert.deepEqual([...cjs], quatrains)
  assert.deepEqual(cjs.byId[1], quatrains[0])
  assert.deepEqual(cjs.legacy, legacy)
  assert.deepEqual(cjs.metadata, metadata)
})

test('khayyam.json and audio manifest on disk match the exports', () => {
  assert.deepEqual(JSON.parse(readFileSync(new URL('../khayyam.json', import.meta.url), 'utf8')), quatrains)
  const manifest = JSON.parse(readFileSync(new URL('../audio/manifest.json', import.meta.url), 'utf8'))
  assert.equal(manifest.length, 106)
  for (const entry of manifest) {
    assert.equal(entry.file, quatrains[entry.id - 1].audio)
    assert.ok(entry.bytes > 0)
    assert.match(entry.sha256, /^[0-9a-f]{64}$/)
  }
})
