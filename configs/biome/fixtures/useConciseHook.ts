import { afterAll, afterEach, beforeAll, beforeEach, mock, spyOn } from 'bun:test'

declare const database: { open: () => Promise<void>; close: () => Promise<void> }
declare const reset: (value?: unknown) => void
let fetchSpy: unknown

afterEach( // flag
  () => {
    mock.restore()
  })
beforeAll( // flag
  async () => {
    await database.open()
  })
afterAll( // flag
  () => {
    return database.close()
  })
beforeEach( // flag
  () => {
    reset('https://example.com/feed')
  })
afterEach(() => { mock.restore() }) // flag
afterEach(() => mock.restore())
afterAll(async () => await database.close())
beforeEach(() => {
  fetchSpy = spyOn(globalThis, 'fetch')
})
beforeEach(() => {
  reset()
  mock.restore()
})
afterEach(() => {
  // The spy outlives the test without this.
  mock.restore()
})
afterEach(() => {
  mock.restore() // The spy outlives the test without this.
})
afterEach(() => {
  mock.restore() /* The spy outlives the test without this. */
})
beforeEach(() => {
  reset({
    path: '/feed',
  })
})
afterAll(() => {
  void database.close()
})
afterEach(() => {})

mock.module( // flag
  'linkedom', () => {
    return { parseHTML: reset }
  })
const readTitle = mock( // flag
  (title: string) => {
    return title.trim()
  })
readTitle.mockImplementation( // flag
  () => {
    return 'The Verge'
  })
readTitle.mockImplementationOnce( // flag
  () => {
    return 'News'
  })
const readBody = mock(() => 'body')
const track = mock(() => {
  reset()
})
const fail = mock(() => {
  throw new Error('No feed')
})
const readItem = mock(() => {
  return {
    title: 'The Verge',
  }
})
const readSeries = mock((from: string, to: string, series: Record<string, Array<number>>) => {
  return Promise.resolve(series[`${from}-${to}`] ?? [])
})
const readCanonicalLink = mock((html: string, pageUrl: string): string | undefined => {
  return new URL(html, pageUrl).href
})
globalThis.fetch = mock(() => {
  return Promise.resolve(new Response('<rss></rss>', { status: 200 }))
}) as unknown as typeof fetch
const readLater = () => {
  return reset()
}
