#!/usr/bin/env node
// Regenerate khayyam.json and audio/manifest.json from khayyam.yaml.
// khayyam.yaml is the only hand-edited source; generated files must not be edited.
import { writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { jsonText, loadSource, manifestFromAudio, quatrainsFromYaml } from './lib.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const quatrains = quatrainsFromYaml(await loadSource(root))
await writeFile(join(root, 'khayyam.json'), jsonText(quatrains))

const manifest = await manifestFromAudio(root)
await writeFile(join(root, 'audio/manifest.json'), jsonText(manifest))

console.log(`wrote khayyam.json (${quatrains.length} quatrains) and audio/manifest.json`)
