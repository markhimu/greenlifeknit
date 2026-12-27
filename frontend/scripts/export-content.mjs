// Exports the bundled site content (app/data/site.ts and app/data/pages.ts) into
// ../backend/database/seeders/content.json, which the admin panel's ContentSeeder loads.
//   npm run export-content
// Run it after changing the bundled defaults; then `php artisan db:seed --class=ContentSeeder` in ../backend
// reloads the admin panel (this replaces content edited in the admin, inquiries and users are kept).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url, { alias: { '~': path.join(root, 'app') } })
const site = await jiti.import(path.join(root, 'app/data/site.ts'))
const pages = await jiti.import(path.join(root, 'app/data/pages.ts'))

const sections = {
  company: site.company, nav: site.nav, stats: site.stats,
  seo: pages.seo, header: pages.header, footer: pages.footer, cta: pages.cta, labels: pages.labels, errorPage: pages.errorPage,
  home: pages.home, about: pages.about, facilities: pages.facilities, productsPage: pages.productsPage,
  sustainability: pages.sustainability, contact: pages.contact,
}
const collections = {
  units: site.units, productCats: site.productCats, products: site.products,
  certifications: site.certifications, clients: site.clients, people: site.people,
}

const out = path.join(root, '..', 'backend', 'database', 'seeders', 'content.json')
fs.mkdirSync(path.dirname(out), { recursive: true })
// leave the file alone when nothing changed, so a release build does not show a change in git
const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null
if (old && JSON.stringify({ sections: old.sections, collections: old.collections }) === JSON.stringify({ sections, collections })) {
  console.log(`content.json is up to date (${path.relative(root, out)})`)
  process.exit(0)
}
fs.writeFileSync(out, JSON.stringify({ exportedAt: new Date().toISOString(), sections, collections }, null, 1) + '\n')
console.log(`sections: ${Object.keys(sections).length}, products: ${site.products.length}, units: ${site.units.length}, people: ${site.people.length} -> ${path.relative(root, out)}`)
