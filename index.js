/*
 * This file is part of omarkhayyam
 * Copyright: (c) 2018 Mehdi Sadeghi
 * License: MIT
 */

const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const readJson = (file) => JSON.parse(readFileSync(join(__dirname, file), 'utf8'))

const quatrains = readJson('khayyam.json')
const byId = Object.fromEntries(quatrains.map((q) => [q.id, q]))

/**
 * @deprecated Pre-2.0 shape: plain arrays of four line strings.
 * Use `quatrains` / `byId` instead; this will be removed in a future major release.
 */
const legacy = quatrains.map((q) => q.lines)
const metadata = readJson('metadata.json')

module.exports = quatrains
module.exports.default = quatrains
module.exports.quatrains = quatrains
module.exports.byId = byId
module.exports.legacy = legacy
module.exports.metadata = metadata
