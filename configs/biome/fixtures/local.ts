export const parseUrl = (url: string): URL => {
  return new URL(url)
}

export const parseHttpUrl = (url: string, base: string): URL => {
  return new URL(url, base)
}
