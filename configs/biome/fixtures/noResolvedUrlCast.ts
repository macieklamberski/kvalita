import type { BuiltUrl, MatchedUrl, Nullish, RawUrl, ResolvedUrl, RepairedUrl } from 'trousse'
import { parseResolvedUrl, toBuiltUrl } from 'trousse'

declare const value: string
declare const label: string
declare const callback: (url: string) => string
type Url = RawUrl | ResolvedUrl | BuiltUrl
const read = value as ResolvedUrl // flag
const repaired = value as RepairedUrl // flag
const matched = value as MatchedUrl // flag
const doubled = value as unknown as ResolvedUrl // flag
const optional = value as ResolvedUrl | undefined // flag
const reversed = value as undefined | ResolvedUrl // flag
const nullable = value as null | RepairedUrl | undefined // flag
const nullish = value as Nullish<MatchedUrl> // flag
const built = value as BuiltUrl // flag
const builtOptional = value as BuiltUrl | undefined // flag
const builtNullish = value as Nullish<BuiltUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const list = value as ResolvedUrl[] // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const array = value as Array<ResolvedUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const readonlyArray = value as ReadonlyArray<MatchedUrl> // flag
const angled = <ResolvedUrl>value // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const angledArray = <Array<RepairedUrl>>value // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const builtList = value as BuiltUrl[] // flag
const builtAngled = <BuiltUrl>value // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const nestedOptional = value as Array<ResolvedUrl | undefined> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const parenthesized = value as (MatchedUrl | undefined)[] // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const nullishList = value as Nullish<Array<BuiltUrl>> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const set = value as Set<ResolvedUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const readonlySet = value as ReadonlySet<RepairedUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const promised = value as Promise<MatchedUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const mapped = value as Map<string, ResolvedUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const recorded = value as Record<string, BuiltUrl> // flag
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const rawList = value as Array<RawUrl>
const rawAngled = <RawUrl>value
// @ts-expect-error A string does not overlap the cast type, so tsc refuses it.
const keyed = value as Map<ResolvedUrl, string>
const parameter = value as Parameters<typeof parseResolvedUrl>[0]
const raw = value as RawUrl
const text = read as string
const rawOptional = value as RawUrl | undefined
const excluded = value as Exclude<Url, ResolvedUrl>
const builtExcluded = value as Exclude<Url, BuiltUrl>
const repairedExcluded = value as Exclude<Url, RepairedUrl>
const handler = callback as (url: RepairedUrl) => string
const kind = label as 'ResolvedUrl' | 'RawUrl'
const parsed = parseResolvedUrl(read)
const annotated: ResolvedUrl | undefined = read
const marked = toBuiltUrl(value)
