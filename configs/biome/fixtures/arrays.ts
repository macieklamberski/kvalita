export const omitEmpty = <TValue>(values: Array<TValue>): Array<TValue> => {
  return values.filter(Boolean)
}
