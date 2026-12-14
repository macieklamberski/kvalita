import type { MatchedUrl, RawUrl, ResolvedUrl, RepairedUrl } from 'trousse'

declare const value: string
const read = value as ResolvedUrl // flag
const repaired = value as RepairedUrl // flag
const matched = value as MatchedUrl // flag
const doubled = value as unknown as ResolvedUrl // flag
const raw = value as RawUrl
const text = read as string
