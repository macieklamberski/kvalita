import { coerceArray } from 'trousse'

declare const value: string | Array<string>
declare const other: string
const values = Array.isArray(value) ? value : [value] // flag
const negated = !Array.isArray(value) ? [value] : value // flag
const first = Array.isArray(value) ? value[0] : value // flag
const negatedFirst = !Array.isArray(value) ? value : value[0] // flag
const typed = typeof value === 'string' ? [value] : value
const mixed = Array.isArray(value) ? value : [other]
const length = Array.isArray(value) ? value.length : 0
const flat = [value].flat() // flag
const spread = [value, other].flat()
const coerced = coerceArray(value ?? []) // flag
const truthy = coerceArray(value || [])
const fallback = coerceArray(value ?? [other])
declare const isValid: (item: string) => boolean
declare const toUrls: (item: string) => Array<string>
declare const report: (item: string) => void
const allValid = Array.isArray(value) ? value.every(isValid) : isValid(value) // flag
const anyValid = Array.isArray(value) ? value.some(isValid) : isValid(value) // flag
const urls = Array.isArray(value) ? value.flatMap(toUrls) : toUrls(value) // flag
Array.isArray(value) ? value.forEach(report) : report(value) // flag
const negatedValid = !Array.isArray(value) ? isValid(value) : value.every(isValid) // flag
const mapped = Array.isArray(value) ? value.map(toUrls) : toUrls(value)
const filtered = Array.isArray(value) ? value.filter(isValid) : isValid(value)
const otherValid = Array.isArray(value) ? value.every(isValid) : isValid(other)
const otherCallback = Array.isArray(value) ? value.some(isValid) : toUrls(value)
