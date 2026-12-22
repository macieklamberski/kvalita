import * as urls from 'trousse'
import { isHttpUrl, parseUrl, type RepairUrlFn, repairUrl, resolveUrl } from 'trousse'

export { repairUrl } from 'trousse' // flag
declare const repairAndResolveUrl: <T extends string>(url: T, base: string) => string
const repaired = repairUrl('example.com/feed')
const resolved = resolveUrl('/feed', 'https://example.com')
const parsed = parseUrl('https://example.com/feed')
const isHttp = isHttpUrl('https://example.com/feed')
const namespaced = urls.parseHttpUrl('https://example.com/feed')
const typed = repairAndResolveUrl<string>('/feed', 'https://example.com') // flag
export const defaultRepairUrl: RepairUrlFn = repairUrl
