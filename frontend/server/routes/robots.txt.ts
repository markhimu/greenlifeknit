// robots.txt pointing at the sitemap on the same domain.
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\n\nSitemap: ${getRequestURL(event).origin}/sitemap.xml\n`
})
