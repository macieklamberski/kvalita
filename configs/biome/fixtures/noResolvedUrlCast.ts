import type { BuiltUrl, MatchedUrl, Nullish, RawUrl, ResolvedUrl, RepairedUrl } from 'trousse'
import { parseResolvedUrl, toBuiltUrl } from 'trousse'

declare const value: string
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
const rawList = value as Array<RawUrl>
const rawAngled = <RawUrl>value
const parameter = value as Parameters<typeof parseResolvedUrl>[0]
const raw = value as RawUrl
const text = read as string
const rawOptional = value as RawUrl | undefined
const parsed = parseResolvedUrl(value)
const annotated: ResolvedUrl | undefined = parsed
const marked = toBuiltUrl(value)
