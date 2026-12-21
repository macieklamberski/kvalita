import { getFragmentParam, getQueryParam, getQueryParamValues, normalizeUrl, toBuiltUrl } from 'trousse'

declare const element: HTMLElement
declare const iframe: HTMLIFrameElement
declare const anchor: HTMLAnchorElement
declare const url: URL
declare const page: URL
declare const entry: { src: string }
declare const id: string
declare const hooks: { cleanUrl: (url: string) => string }
declare const getMainUrl: (url: string) => string
const attribute = toBuiltUrl(element.getAttribute('data-src')) // flag
const optional = toBuiltUrl(element?.getAttribute('href')) // flag
const dataset = toBuiltUrl(element.dataset.url) // flag
const text = toBuiltUrl(element.textContent) // flag
const markup = toBuiltUrl(element.innerHTML) // flag
const nodeValue = toBuiltUrl(element.firstChild?.nodeValue) // flag
const source = toBuiltUrl(iframe.src) // flag
const link = toBuiltUrl(anchor.href) // flag
const found = toBuiltUrl(element.querySelector('a')?.href) // flag
const query = toBuiltUrl(getQueryParam(url, 'url')) // flag
const values = toBuiltUrl(getQueryParamValues(url, 'url')[0]) // flag
const fragment = toBuiltUrl(getFragmentParam(url, 'url')) // flag
const search = toBuiltUrl(url.searchParams.get('url')) // flag
const params = toBuiltUrl(new URLSearchParams(url.search).get('url')) // flag
const embed = toBuiltUrl(`https://www.youtube.com/embed/${getQueryParam(url, 'v')}`) // flag
const literal = toBuiltUrl('https://www.youtube.com/oembed')
const composed = toBuiltUrl(`https://www.youtube.com/embed/${id}`)
const fromUrl = toBuiltUrl(url.href) // info
const fromEntry = toBuiltUrl(entry.src) // info
const resolved = toBuiltUrl(new URL(id, url).href) // info
const fromPage = toBuiltUrl(page.href) // info
const normalized = toBuiltUrl(normalizeUrl(url.href, {})) // info
const main = toBuiltUrl(getMainUrl(url.href))
const origin = toBuiltUrl(`${url.origin}/oembed?url=${url.href}`)
const both = toBuiltUrl(`${anchor.href}#${url.href}`) // flag
const elementFirst = toBuiltUrl(`${url.href}${anchor.href}`) // flag
const variable = toBuiltUrl(id)
const cleaned = hooks.cleanUrl(element.getAttribute('src') ?? '')
const read = element.getAttribute('src')
