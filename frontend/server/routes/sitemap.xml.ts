// XML sitemap of the website's pages. The domain comes from the request, so it is right on any address.
const PATHS = ['/', '/about', '/facilities', '/products', '/sustainability', '/contact']

export default defineEventHandler((event) => {
  const base = getRequestURL(event).origin
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PATHS.map((p) => `<url><loc>${base}${p}</loc></url>`).join('')}</urlset>\n`
})
