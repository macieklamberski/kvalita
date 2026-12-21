declare const name: string
declare const index: number
declare const value: string
declare const base: object
const map = {}
const typed: Record<string, string> = {}
const cast = {} as Record<string, string>
const checked = {} satisfies Record<string, string>
const derived = Object.create(base)
const bare = Object.create(null)
const list: Array<string> = []
const built = new Array<string>()
const lookup = new Map<string, string>()
const bytes = new Uint8Array(4)
// @ts-expect-error An object typed {} takes no key.
map[name] = value // flag
typed[name] = value // flag
typed[`${name}`] = value // flag
cast[name] = value // flag
// @ts-expect-error An object typed {} takes no key.
checked[name] = value // flag
derived[name] = value // flag
typed['literal'] = value
typed[0] = value
bare[name] = value
list[index] = value
built[index] = value
// @ts-expect-error A Map takes a key through set.
lookup[name] = value
bytes[index] = 1
typed.name = value
