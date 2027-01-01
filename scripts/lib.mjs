import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse } from 'yaml'

export const EXPECTED_COUNT = 106
export const LINE_KEYS = ['A', 'B', 'C', 'D']

export const audioPath = (id) => `audio/Q${String(id).padStart(3, '0')}.ogg`

export async function loadSource(root) {
  const text = await readFile(join(root, 'khayyam.yaml'), 'utf8')
  return parse(text)
}

export function quatrainsFromYaml(data) {
  const rubaiyat = data?.RUBAIYAT
  if (!rubaiyat || typeof rubaiyat !== 'object' || Array.isArray(rubaiyat)) {
    throw new Error('khayyam.yaml: missing RUBAIYAT mapping')
  }
  const ids = Object.keys(rubaiyat).map(Number).sort((a, b) => a - b)
  if (ids.length !== EXPECTED_COUNT || ids.some((id, i) => id !== i + 1)) {
    throw new Error(`khayyam.yaml: expected ids 1..${EXPECTED_COUNT}, got ${ids.length} entries`)
  }
  return ids.map((id) => {
    const entry = rubaiyat[id]
    const keys = entry && typeof entry === 'object' ? Object.keys(entry) : []
    if (keys.length !== LINE_KEYS.length || !LINE_KEYS.every((k) => keys.includes(k))) {
      throw new Error(`khayyam.yaml: quatrain ${id} must have exactly ${LINE_KEYS.join(', ')}`)
    }
    const lines = LINE_KEYS.map((k) => {
      const line = entry[k]
      if (typeof line !== 'string' || line.trim() === '') {
        throw new Error(`khayyam.yaml: quatrain ${id} line ${k} is empty or not a string`)
      }
      return line.trim()
    })
    return { id, lines, audio: audioPath(id) }
  })
}

export async function manifestFromAudio(root) {
  const entries = []
  for (let id = 1; id <= EXPECTED_COUNT; id++) {
    const file = audioPath(id)
    let bytes
    try {
      bytes = await readFile(join(root, file))
    } catch {
      throw new Error(`missing audio file: ${file}`)
    }
    entries.push({
      id,
      file,
      bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    })
  }
  return entries
}

export const jsonText = (value) => JSON.stringify(value, null, 2) + '\n'
