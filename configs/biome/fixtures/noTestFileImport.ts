// @ts-expect-error A test file would run as a test, so none sits behind the path.
import { a } from './parse.test.ts' // flag
// @ts-expect-error A test file would run as a test, so none sits behind the path.
import { b } from './helpers.test' // flag
import { c } from './parse.ts'
import { d } from './testing.ts'

export const value = [a, b, c, d]
