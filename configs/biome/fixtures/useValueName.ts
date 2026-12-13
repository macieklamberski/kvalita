declare const parse: (value: string, base?: string) => string
const input = 'https://example.com/feed.xml' // flag
const data = parse(input) // flag
const value = 'https://example.com/feed.xml'
const expected = parse(value)
const url = 'https://example.com/feed.xml'
it('should parse the url', () => {
  const url = 'https://example.com/feed.xml' // flag
  expect(parse(url)).toBe(url)
})
test('should parse the url', () => {
  const url = 'https://example.com/feed.xml' // flag
  expect(parse(url)).toBe(url)
})
it('should resolve the value against the url', () => {
  const value = '/feed.xml'
  const url = 'https://example.com/'
  expect(parse(value, url)).toBe('https://example.com/feed.xml')
})
it('should parse the value', () => {
  const value = 'https://example.com/feed.xml'
  expect(parse(value)).toBe(value)
})
export { data, expected, url, value }
