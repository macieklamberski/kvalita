declare const value: object
const isPlain = Object.getPrototypeOf(value) === Object.prototype // flag
const isNotPlain = Object.getPrototypeOf(value) !== Object.prototype // flag
const isTagged = Object.prototype.toString.call(value) === '[object Object]' // flag
const isNotTagged = Object.prototype.toString.call(value) !== '[object Object]' // flag
const isNullPrototype = Object.getPrototypeOf(value) === null
const isArrayTag = Object.prototype.toString.call(value) === '[object Array]'
const isElement = Object.getPrototypeOf(value) === HTMLElement.prototype
