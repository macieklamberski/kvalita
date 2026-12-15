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
const list = value as ResolvedUrl[] // flag
const array = value as Array<ResolvedUrl> // flag
const readonlyArray = value as ReadonlyArray<MatchedUrl> // flag
const angled = <ResolvedUrl>value // flag
const angledArray = <Array<RepairedUrl>>value // flag
const builtList = value as BuiltUrl[] // flag
const builtAngled = <BuiltUrl>value // flag
const nestedOptional = value as Array<ResolvedUrl | undefined> // flag
const parenthesized = value as (MatchedUrl | undefined)[] // flag
const nullishList = value as Nullish<Array<BuiltUrl>> // flag
const rawList = value as Array<RawUrl>
const rawAngled = <RawUrl>value
const parameter = value as Parameters<typeof parseResolvedUrl>[0]
const raw = value as RawUrl
const text = read as string
const rawOptional = value as RawUrl | undefined
const excluded = value as Exclude<Url, ResolvedUrl>
const builtExcluded = value as Exclude<Url, BuiltUrl>
const handler = callback as (url: RepairedUrl) => string
const kind = label as 'ResolvedUrl' | 'RawUrl'
const parsed = parseResolvedUrl(value)
const annotated: ResolvedUrl | undefined = parsed
const marked = toBuiltUrl(value)
