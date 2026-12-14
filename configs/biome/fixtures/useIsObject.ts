declare const value: unknown
declare const other: unknown
declare const isReady: boolean
const isRecord = typeof value === 'object' && value !== null && !Array.isArray(value) // flag
const isNullFirst = value !== null && typeof value === 'object' && !Array.isArray(value) // flag
const isNullLast = typeof value === 'object' && !Array.isArray(value) && value !== null // flag
const isArrayFirst = !Array.isArray(value) && value !== null && typeof value === 'object' // flag
const isCoerced = !!value && typeof value === 'object' && !Array.isArray(value) // flag
const isTruthy = value && typeof value === 'object' && !Array.isArray(value) // flag
const isCoercedMiddle = typeof value === 'object' && !!value && !Array.isArray(value) // flag
const isTruthyMiddle = typeof value === 'object' && value && !Array.isArray(value) // flag
const isAfter = isReady && value !== null && typeof value === 'object' && !Array.isArray(value) // flag
const isBefore = value !== null && typeof value === 'object' && !Array.isArray(value) && isReady // flag
const isGrouped = isReady && (typeof value === 'object' && value !== null) && !Array.isArray(value) // flag
const isNotRecord = typeof value !== 'object' || value === null || Array.isArray(value) // flag
const isNotNullFirst = value === null || typeof value !== 'object' || Array.isArray(value) // flag
const isNotFalsy = !value || typeof value !== 'object' || Array.isArray(value) // flag
const isNotArrayFirst = Array.isArray(value) || !value || typeof value !== 'object' // flag
const isNotAfter = !isReady || typeof value !== 'object' || value === null || Array.isArray(value) // flag
const isObjectOrArray = typeof value === 'object' && value !== null // flag
const isTruthyObjectOrArray = value && typeof value === 'object' // flag
const isReadyObjectOrArray = isReady && typeof value === 'object' && value !== null // flag
const isNotObjectOrArray = typeof value !== 'object' || value === null // flag
const isKeyed = value && typeof value === 'object' && 'key' in value // flag
const isMixed = typeof value === 'object' && other !== null && !Array.isArray(value)
const isMixedBare = typeof value === 'object' && other !== null
const isNested = typeof value === 'object' && [value !== null].some(Boolean) && !Array.isArray(value)
const isEither = typeof value === 'object' && (value !== null || isReady)
const isTypeOnly = typeof value === 'object'
