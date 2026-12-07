import { expect } from 'bun:test'
declare const value: Array<unknown>
const expected: Array<unknown> = []
expect(value).toEqual([]) // flag
expect(value).toEqual(expected)
expect(value).toEqual([1])
expect(value).toHaveLength(0)
