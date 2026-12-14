import { isHttpUrl, parseResolvedUrl, parseUrl, repairUrl, resolveUrl } from 'trousse'

declare const value: string
declare const resolvedUrl: Parameters<typeof parseResolvedUrl>[0]
declare const base: string
declare const hooks: {
  repairUrl: <TUrl extends string>(url: TUrl) => string
  repairAndResolveUrl: <TUrl extends string>(url: TUrl, baseUrl?: string) => string | undefined
  resolveUrl: (url: string, baseUrl?: string) => string | undefined
}
const { repairUrl: repair } = hooks
const repaired = repairUrl(value) // flag
const resolved = resolveUrl(value, base) // flag
const parsed = parseUrl(value) // flag
const host = parseUrl(value)?.hostname // flag
const isWeb = isHttpUrl(value) // flag
const twice = resolveUrl(repairUrl(value), base) // flag
const typed = hooks.repairUrl<string>(value) // flag
const typedResolved = hooks.repairAndResolveUrl<string>(value, base) // flag
const optional = hooks?.repairUrl<string>(value) // flag
const hooked = hooks.resolveUrl(hooks.repairUrl(value), base)
const inferred = hooks.repairAndResolveUrl(value, base)
const local = repair(value)
const referenced = [repairUrl, resolveUrl]
const resolvedHost = parseResolvedUrl(resolvedUrl)?.hostname
