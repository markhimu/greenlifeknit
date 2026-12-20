import tailwindcss from '@tailwindcss/vite'

const description =
  'Green Life Knit Composite Ltd. is a knit composite garment exporter in Ashulia, Dhaka: knitting, dyeing, printing, embroidery, washing and sewing under one roof, shipping to the USA, Europe and Canada.'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText'] },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Knit Composite Garment Manufacturer in Bangladesh',
      titleTemplate: '%s | Green Life Knit Composite Ltd.',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#101512' },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Green Life Knit Composite Ltd.' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: '/images/knitting-machine.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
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
  nitro: {
    preset: 'static',
    prerender: { crawlLinks: true, routes: ['/'], autoSubfolderIndex: false },
  },
})
