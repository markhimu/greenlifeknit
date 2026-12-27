# Green Life admin panel and API

Laravel 13 + Filament 5. The admin panel at `/admin` manages everything the website shows. The website
(`../frontend`, Nuxt on Cloudflare) reads it from `GET /api/content` and sends its inquiry form to `POST /api/inquiries`.

## What the admin manages

| Menu | What it changes on the website |
|---|---|
| Inquiries > Buyer inquiries | Messages from the Contact page form: status (New, Replied, Closed) and internal notes. Each one is also emailed. |
| Website content > Products | The product gallery. "Upload many photos" adds up to 60 at once into one category; drag to reorder; bulk move, show, hide, delete. |
| Website content > Product categories | Men, Women, Boys, Girls: tab names, descriptions, the two photos on the home page cards. |
| Website content > Factory units | Facilities page: title, summary, photos with captions, facts table, machinery list. Also the footer list. |
| Website content > Certifications / Clients | Logos in the home page strips and the Sustainability page. |
| Website content > People | Board of directors (portrait, designation, email) and management contacts (phone or email). |
| Pages & settings > Pages & site settings | Company info, logo and its text, favicon, phones, emails, offices, map, profile PDF, main menu, key numbers, header, footer, inquiry band, search-engine texts, small labels, 404 page, and every heading, paragraph, button, photo and video of each page. |
| Pages & settings > Staff accounts | Who can sign in. Each person can change their own password under the avatar menu. |

## API

| | |
|---|---|
| `GET /api/content` | All website content in the shape of `frontend/app/data/site.ts` and `pages.ts`. Cached until anything is saved. |
| `POST /api/inquiries` | `name, company, email, phone, country, product, quantity, message` -> `201 {"reference": "GL-…"}`. 6 per 10 minutes per IP; the hidden `website` field must stay empty. |

Allowed browser origins come from `CORS_ORIGINS` in `.env`.

## Code map

- `app/Support/Content.php` builds the API payload; `Assets.php` converts file paths (see the class comment);
  `Sections.php` lists the page sections; `Fields.php` says which keys are photos, videos or PDFs.
- `app/Filament/Support/SectionSchema.php` builds each page section's form from the shape of its content, so a new
  field added to `frontend/app/data/pages.ts` gets an input after `npm run export-content` and a re-seed.
- `database/seeders/ContentSeeder.php` loads `content.json` (replaces content; inquiries and staff accounts stay).
- `app/Http/Controllers/InstallController.php` is the one-time setup link for hosting without a terminal.

## Run and test

See the project README. `php artisan test` runs 17 tests (API shape and caching, inquiries incl. bots and rate
limit, every admin page, the setup link, file path mapping).
