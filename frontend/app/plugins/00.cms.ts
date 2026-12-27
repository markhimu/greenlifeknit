import { applyCms, type CmsPayload } from '~/utils/cms'

// Loads the site content from the admin panel's API on every page request (server) and hands it to the browser in
// the page payload. Set NUXT_PUBLIC_API_BASE (e.g. http://127.0.0.1:8200/api) to switch it on.
// On the server the response is kept for a few seconds, so a burst of page views costs one API call;
// an edit in the admin panel shows up on the next page load after that. If the API is down the last content
// (or the bundled content) is used and the API is not asked again for a minute, so pages stay fast.
const TTL = 5_000
const RETRY = 60_000
let cache: { until: number; data: CmsPayload | null } | undefined

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig()
  // On Cloudflare: if the Worker variable did not reach the runtime config, read it from the request's env.
  // Writing it into the public config also hands it to the browser, so the inquiry form posts to the API too.
  if (import.meta.server && !config.public.apiBase) {
    const env = (useRequestEvent()?.context as { cloudflare?: { env?: Record<string, unknown> } } | undefined)?.cloudflare?.env
    const fromEnv = env?.NUXT_PUBLIC_API_BASE
    if (typeof fromEnv === 'string' && fromEnv.trim()) config.public.apiBase = fromEnv.trim().replace(/\/+$/, '')
  }
  const base = config.public.apiBase as string
  const state = useState<CmsPayload | null>('cms', () => null)

  if (import.meta.server && base) {
    if (!cache || Date.now() > cache.until) {
      const data = await $fetch<CmsPayload>(`${base}/content`, { timeout: 4000 }).catch((e) => {
        console.warn('[cms] content API unavailable, using bundled content:', e?.message ?? e)
        return undefined
      })
      cache = data ? { until: Date.now() + TTL, data } : { until: Date.now() + RETRY, data: cache?.data ?? null }
    }
    state.value = cache.data
  }

  if (state.value) applyCms(state.value)
})
