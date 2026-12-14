import { isHttpUrl, parseUrl, repairUrl, resolveUrl } from 'trousse'

declare const value: string
declare const base: string
declare const hooks: {
  repairUrl: (url: string) => string
  resolveUrl: (url: string, baseUrl?: string) => string | undefined
}
const repaired = repairUrl(value) // flag
const resolved = resolveUrl(value, base) // flag
const parsed = parseUrl(value) // flag
const host = parseUrl(value)?.hostname // flag
const isWeb = isHttpUrl(value) // flag
const twice = resolveUrl(repairUrl(value), base) // flag
const hooked = hooks.resolveUrl(hooks.repairUrl(value), base)
const referenced = [repairUrl, resolveUrl]
