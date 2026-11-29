declare const parse: (value: string) => string
const url = 'https://example.com/feed.xml' // flag
const value = 'https://example.com/feed.xml'
const feedUrl = parse(url)
export { feedUrl, value }
