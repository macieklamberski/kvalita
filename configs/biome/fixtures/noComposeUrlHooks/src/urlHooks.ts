import { type ComposedUrlHooks, composeUrlHooks, type UrlHooks } from 'trousse'

export const createUrlHooks = (options: UrlHooks): ComposedUrlHooks => {
  return composeUrlHooks(options)
}

export const defaultUrlHooks = composeUrlHooks()
