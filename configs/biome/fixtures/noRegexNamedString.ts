const digitsRegex = '[0-9]+' // flag
const hostRegex = `${digitsRegex}\\.example\\.com` // flag
const rawRegex = String.raw`\d+` // flag
export const pathRegex: string = '/feed' // flag
const wordsPattern = '[a-z]+'
const builtRegex = new RegExp(wordsPattern)
const wordRegex = /[a-z]+/
const regexSource = '[a-z]+'
