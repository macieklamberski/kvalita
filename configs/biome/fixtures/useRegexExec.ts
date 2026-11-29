declare const value: string
declare const url: URL
declare const maybeValue: string | undefined
declare const importedRegex: RegExp
const pathRegex = /^\/feed\/(\d+)$/
const spaceRegex = /\s+/g
const pattern = /\d+/
const fromPath = url.pathname.match(pathRegex) // flag
const fromValue = value.match(importedRegex) // flag
const fromLiteral = value.match(/\d+/) // flag
const fromFlags = value.match(/\d+/iu) // flag
const fromOptional = maybeValue?.match(pathRegex) // flag
const fromOptionalLiteral = maybeValue?.match(/\d+/) // flag
const fromExec = pathRegex.exec(url.pathname)
const fromGlobal = value.match(spaceRegex)
const fromGlobalLiteral = value.match(/\d+/g)
const fromUnsuffixed = value.match(pattern)
const fromString = value.match('feed')
