export interface Quatrain {
  /** Quatrain number, 1..106. */
  id: number
  /** The four lines (A, B, C, D) of the quatrain. */
  lines: [string, string, string, string]
  /** Path to the recording, relative to the package root. */
  audio: string
}

export interface Metadata {
  title: string
  author: string
  compiledBy: string
  sourceIsbn: string
  maintainer: string
  textLicense: string
  textLicenseUrl: string
  codeLicense: string
}

export declare const quatrains: Quatrain[]
export declare const byId: Record<number, Quatrain>
/** @deprecated Pre-2.0 shape; use `quatrains` / `byId` instead. */
export declare const legacy: string[][]
export declare const metadata: Metadata

declare const _default: Quatrain[]
export default _default
