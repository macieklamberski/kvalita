import { parseHttpUrl, parseResolvedUrl, parseUrl, type RepairUrlFn, repairUrl, resolveUrl } from 'trousse'
import * as trousse from 'trousse'
import { parseUrl as parse, resolveUrl as resolveAgainst } from 'trousse'
import * as local from './local'
import { parseUrl as parseLocal } from './local'

// trousse 4.5.0 adds parseHttpUrl, and the lockfile still resolves 4.4.0.
declare module 'trousse' {
  export const parseHttpUrl: (value: string, base?: string) => URL | undefined
}

declare const value: string
declare const resolvedUrl: Parameters<typeof parseResolvedUrl>[0]
declare const base: string
const isHttpUrl = (url: string): boolean => {
  return url.startsWith('https://')
}
declare const hooks: {
  repairUrl: <TUrl extends string>(url: TUrl) => string
  repairAndResolveUrl: <TUrl extends string>(url: TUrl, baseUrl?: string) => string | undefined
  resolveUrl: (url: string, baseUrl?: string) => string | undefined
}
const { repairUrl: repair } = hooks
export const parseFeedUrl = parse // flag
const readLocal = parseLocal
const repaired = repairUrl(value) // flag
const resolved = resolveUrl(value, base) // flag
const parsed = parseUrl(value) // flag
const host = parseUrl(value)?.hostname // flag
const parsedHttp = parseHttpUrl(value, base) // flag
const twice = resolveUrl(repairUrl(value), base) // flag
const typed = hooks.repairUrl<string>(value) // flag
const typedResolved = hooks.repairAndResolveUrl<string>(value, base) // flag
const optional = hooks?.repairUrl<string>(value) // flag
const aliased = parse(value) // flag
const aliasedResolved = resolveAgainst(value, base) // flag
const namespaced = trousse.parseUrl(value) // flag
const namespacedHttp = trousse.parseHttpUrl(value, base) // flag
const namespacedOptional = trousse?.isHttpUrl(value) // flag
const namespacedRepaired = trousse.repairUrl(value) // flag
const reexported = parseFeedUrl(value) // flag
const localParsed = parseLocal(value)
const localAliased = readLocal(value)
const localNamespaced = local.parseUrl(value)
const localHttpParsed = local.parseHttpUrl(value, base)
const namespacedOther = trousse.parseResolvedUrl(resolvedUrl)
const hooked = hooks.resolveUrl(hooks.repairUrl(value), base)
const inferred = hooks.repairAndResolveUrl(value, base)
const destructured = repair(value)
const isWeb = isHttpUrl(value)
const referenced = [repairUrl, resolveUrl]
const resolvedHost = parseResolvedUrl(resolvedUrl)?.hostname
export { isHttpUrl } from 'trousse' // flag
export { repairUrl as repairFeedUrl } from 'trousse' // flag
export { parseHttpUrl as parseFeedHttpUrl } from 'trousse' // flag
export { parseResolvedUrl as parseResolvedFeedUrl, resolveUrl as resolveFeedUrl } from 'trousse' // flag
export * from 'trousse' // flag
export { resolveAgainst } // flag
export { parse as parseTrousseUrl } // flag
export { parseResolvedUrl as parseResolved } from 'trousse'
export type { RepairUrlFn } from 'trousse'
export { parseLocal as parseOwn, readLocal }
export { isHttpUrl as isWebUrl }
export const defaultRepairUrlFn: RepairUrlFn = repairUrl
