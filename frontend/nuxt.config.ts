import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  // NUXT_PUBLIC_API_BASE is the admin panel's API (e.g. https://api.greenlifeknittex.com/api). On Cloudflare set it in
  // the Worker's Settings > Variables and secrets (read on every request) or in the build's variables (baked in).
  // Locally it comes from .env. A loopback address is never baked into a production build, so a bundle built on a
  // laptop cannot point at 127.0.0.1. Without it the site shows its bundled content and the inquiry form opens the
  // visitor's email app.
  runtimeConfig: { public: { apiBase: buildApiBase() } },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'] },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#101512' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..800&family=DM+Sans:opsz,wght@9..40,400..600&display=swap' },
      ],
      script: [
        // Reveal styles only apply when JS runs, so the page is never blank without it.
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' },
      ],
    },
  },

  // Server-rendered on Cloudflare Workers (see ../wrangler.jsonc): every page is built on request from the admin
  // panel's content, so an edit saved in the admin shows on the live site at the next page load. Nothing is
  // prerendered, because prerendered pages would be served as static files and miss later edits.
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: { deployConfig: false, nodeCompat: true },
  },
})

function buildApiBase() {
  const v = (process.env.NUXT_PUBLIC_API_BASE ?? '').trim().replace(/\/+$/, '')
  if (!v || process.env.NODE_ENV !== 'production') return v
  return /\/\/(127\.|localhost|0\.0\.0\.0|\[::1\])/.test(v) ? '' : v
}
