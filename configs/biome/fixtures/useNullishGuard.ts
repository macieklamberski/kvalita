declare const value: unknown
declare const other: unknown
const isMissing = value == null // flag
const isSet = value != null // flag
const isEither = value === null || value === undefined // flag
const isEitherSwapped = value === undefined || value === null // flag
const isBoth = value !== null && value !== undefined // flag
const isBothSwapped = value !== undefined && value !== null // flag
const patch = { ...(value != null && { value }) } // flag
declare const isReady: boolean
const isEitherAfter = !isReady || value === null || value === undefined // flag
const isEitherSplit = value === null || !isReady || value === undefined // flag
const isBothAfter = isReady && value !== null && value !== undefined // flag
const isBothBefore = value !== undefined && value !== null && isReady // flag
const isBothGrouped = isReady && (value !== null && isReady) && value !== undefined // flag
const isNull = value === null
const isUndefined = value === undefined
const isNotNull = value !== null
const isMixed = value === null || other === undefined
const isMixedAfter = isReady && value !== null && other !== undefined
const isNestedBoth = value !== null && [value !== undefined].some(Boolean)
