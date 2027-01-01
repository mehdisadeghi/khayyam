import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const readJson = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'))

export const quatrains = readJson('khayyam.json')

/** Lookup by quatrain number (1..106). */
export const byId = Object.fromEntries(quatrains.map((q) => [q.id, q]))

/**
 * @deprecated Pre-2.0 shape: plain arrays of four line strings.
 * Use `quatrains` / `byId` instead; this will be removed in a future major release.
 */
export const legacy = quatrains.map((q) => q.lines)

export const metadata = readJson('metadata.json')

export default quatrains
