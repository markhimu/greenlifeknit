// Content from the admin panel (Laravel, GET {apiBase}/content) replaces the bundled defaults in app/data/*.
// The data modules stay the single source the components import from: applyCms() updates them in place, so
// every page shows admin content without each component knowing about the CMS. Without an API (or if it is
// down) the bundled defaults are used, so the site keeps working.
import * as site from '~/data/site'
import * as pages from '~/data/pages'

const modules: Record<string, Record<string, unknown>> = { site, pages }

// key in the API payload -> [module, export name]
const map: Record<string, [string, string]> = {
  company: ['site', 'company'], nav: ['site', 'nav'], stats: ['site', 'stats'], units: ['site', 'units'],
  productCats: ['site', 'productCats'], products: ['site', 'products'], certifications: ['site', 'certifications'],
  clients: ['site', 'clients'], people: ['site', 'people'],
  seo: ['pages', 'seo'], header: ['pages', 'header'], footer: ['pages', 'footer'], cta: ['pages', 'cta'],
  home: ['pages', 'home'], about: ['pages', 'about'], facilities: ['pages', 'facilities'],
  productsPage: ['pages', 'productsPage'], sustainability: ['pages', 'sustainability'], contact: ['pages', 'contact'],
  labels: ['pages', 'labels'], errorPage: ['pages', 'errorPage'],
}

export type CmsPayload = Record<string, unknown>

const replace = (target: unknown, value: unknown) => {
  if (Array.isArray(target) && Array.isArray(value)) {
    target.splice(0, target.length, ...value)
  } else if (target && typeof target === 'object' && value && typeof value === 'object' && !Array.isArray(value)) {
    // keep bundled keys the admin content does not have (a newer site field), take every admin value
    Object.assign(target, value)
  }
}

export const applyCms = (payload: CmsPayload) => {
  for (const [key, [mod, name]] of Object.entries(map)) {
    if (payload[key] === undefined || payload[key] === null) continue
    replace(modules[mod]![name], payload[key])
  }
}
