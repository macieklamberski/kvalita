import { type ComposedUrlHooks, composeUrlHooks, type RepairUrlFn } from 'trousse'

declare const repairUrlFn: RepairUrlFn
declare const hooks: ComposedUrlHooks
const defaults = composeUrlHooks() // flag
const custom = composeUrlHooks({ repairUrlFn }) // flag
const { repairAndResolveUrl } = composeUrlHooks() // flag
const matchUrl = composeUrlHooks().matchUrl // flag
const resolved = hooks.repairAndResolveUrl('/feed', 'https://example.com')
const referenced = composeUrlHooks
