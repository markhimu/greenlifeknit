# Backend (Laravel) — planned

The site is front end only for now (static Nuxt, deployed to Cloudflare). When the design is approved,
a Laravel API will make the content editable. PHP and Composer are not installed on this machine yet,
so this folder only holds the plan.

## Planned API

| Method | Path | Replaces in the front end |
| --- | --- | --- |
| `POST` | `/api/inquiries` | `mailto:` hand-off in `frontend/app/pages/contact.vue` |
| `GET` | `/api/company` | `company`, `stats` in `frontend/app/data/site.ts` |
| `GET` | `/api/units` | `units` (facts, photos, machinery lists) |
| `GET` | `/api/products?type=` | `products`, `productCats` |
| `GET` | `/api/certifications` | `certifications` |
| `GET` | `/api/clients` | `clients` |
| `GET` | `/api/people` | `directors`, `management` |

Admin panel (Filament or similar) for editing the above, uploading photos and reading inquiries.
Inquiries: store in MySQL, email the merchandising team, rate-limit and add a honeypot field.

All content currently lives in `frontend/app/data/site.ts`, shaped the way the API should return it,
so the switch is: fetch in the page with `useFetch`, keep the same templates.
