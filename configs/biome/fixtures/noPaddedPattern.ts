type Matcher = (value: string | undefined, patterns: string | Array<string>) => boolean
declare const isAnyOf: Matcher
declare const getAnyOf: (value: string | undefined, patterns: Array<string>) => string | undefined
declare const includesAnyOf: Matcher
declare const startsWithAnyOf: Matcher
declare const endsWithAnyOf: Matcher
declare const anyWordMatchesAnyOf: Matcher
declare const includes: (value: string, pattern: string) => boolean
declare const value: string
const isPadded = includesAnyOf(value, ' ad ') // flag
const isLeading = startsWithAnyOf(value, ' http') // flag
const isTrailing = endsWithAnyOf(value, "feed ") // flag
const isTab = isAnyOf(value, '\tfeed') // flag
const entry = getAnyOf(value, [
  'rss',
  ' atom', // flag
  'feed ', // flag
])
const isListed = isAnyOf(value, ['rss', 'atom ']) // flag
const isWord = anyWordMatchesAnyOf(value, [' ad']) // flag
const isInner = includesAnyOf(value, 'two words')
const isTrimmed = isAnyOf(value, ['rss', 'atom'])
const isOther = includes(value, ' ad ')
const isValuePadded = isAnyOf(' value ', 'value')
