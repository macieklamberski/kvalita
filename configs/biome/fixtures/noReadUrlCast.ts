import type { MatchedUrl, RawUrl, ReadUrl, RepairedUrl } from 'trousse'

declare const value: string
const read = value as ReadUrl // flag
const repaired = value as RepairedUrl // flag
const matched = value as MatchedUrl // flag
const doubled = value as unknown as ReadUrl // flag
const raw = value as RawUrl
const text = read as string
