# khayyam [![npm version](https://badge.fury.io/js/khayyamjs.svg)](https://badge.fury.io/js/khayyamjs)

106 Omar Khayyam quatrains, with a recording for each.

`khayyam.yaml` is the hand-edited source of truth. `khayyam.json` and
`audio/manifest.json` are generated from it (`npm run build`) — do not edit
them by hand. The npm package ships the generated JSON, not a YAML parser.

# Install

    npm install khayyamjs

# Use

ESM:

    import khayyam, { byId } from 'khayyamjs'

    console.log(khayyam[0]) // { id: 1, lines: [...4 lines...], audio: 'audio/Q001.ogg' }
    console.log(byId[42].lines)

CommonJS:

    const khayyam = require('khayyamjs')
    console.log(khayyam[0].lines)

Other languages — use the generated JSON directly (no parser dependency):

    python3 -c "import json; print(json.load(open('khayyam.json'))[0])"

The pre-2.0 `string[][]` shape is still available as the deprecated
`legacy` export, but new code should use `quatrains` / `byId`.

# Audio

Recordings live in `audio/Q001.ogg` … `audio/Q106.ogg` (not in the npm
tarball). `audio/manifest.json` maps each quatrain id to its file, size,
and SHA-256.

# Release

Bump `version` in `package.json`, commit, then push a matching `vX.Y.Z`
tag. GitHub Actions runs the tests and publishes to npm:

    git tag v2.0.0 && git push origin v2.0.0

Publishing uses npm Trusted Publishing (OIDC) through `publish.yml`; no
`NPM_TOKEN` secret is required. The trusted publisher must allow `npm publish`
for `mehdisadeghi/khayyam` and the `publish.yml` workflow.

# Develop

    npm ci
    npm run build    # regenerate khayyam.json and audio/manifest.json
    npm test         # validate khayyam.yaml + generated files, run tests

# License

The quatrain texts are CC BY 4.0 (see `metadata.json`). The code in this
repository is MIT.
