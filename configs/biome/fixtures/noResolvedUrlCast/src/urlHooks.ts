import type { BuiltUrl, MatchedUrl, RepairedUrl, ResolvedUrl } from 'trousse'

declare const value: string
const resolved = value as ResolvedUrl
const repaired = value as RepairedUrl
const matched = <MatchedUrl>value
const built = value as BuiltUrl // flag
