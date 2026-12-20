# Green Life Knit Composite Ltd. — website

Front-end redesign of greenlifeknittex.com. Nuxt 4 + Tailwind CSS 4 + GSAP, generated as a static site
for Cloudflare. A Laravel API is planned once the design is approved (see `backend/README.md`).

```
frontend/          Nuxt app
  app/data/site.ts   all copy and facts (one file, easy to hand over to the API later)
  app/pages/         /, /about, /facilities, /products, /sustainability, /contact
  app/plugins/motion.ts  scroll animations (v-reveal, v-split, v-count, v-parallax, v-grow)
  public/images      optimised photos (generated, do not edit by hand)
  public/video       hero and yarn loops
  raw/               source photos the images script reads
  scripts/           optimize-images.mjs, crop-sources.mjs
backend/           Laravel plan (not built yet)
wrangler.jsonc     Cloudflare Workers deploy config
```

## Run locally

```bash
cd frontend
npm install
npm run dev          # http://localhost:3000
npm run generate     # static build in frontend/.output/public
```

After changing anything in `frontend/raw/`, run `npm run images`.

## Deploy to Cloudflare

Either option works.

- **Workers (Workers Builds):** connect the Git repo in Cloudflare, keep the default deploy command
  `npx wrangler deploy`. `wrangler.jsonc` at the root builds the site and uploads `frontend/.output/public`.
- **Pages:** create a Pages project from the repo with root directory `frontend`, build command
  `npm run generate`, output directory `.output/public`.

## Where the content came from

- **Company profile 2026** (`Update Company Profile (GLKCL)2026.pdf`): about text, vision, quality mission,
  strengths, core values, guiding principles, health and safety, units, capacities, machinery lists,
  directors, management, head office and factory contacts, factory photos (building, showroom, dyeing,
  slitter, knitting, embroidery, washing, ETP, auto print).
- **Current website** greenlifeknittex.com: the 44 product photos, 36 client logos, the tagline
  "One Stop Knit Solution", the logo, and the higher-resolution floor photos (cutting, sewing, ironing,
  print tables, knitting) from the profile PDF it links to. Duplicates were dropped in favour of the
  sharper copy.
- **Client folder**: logo, certification sheet (all 19 logos cut from `certification.jpeg`; `certification 2.jpeg`
  is the same picture), director photos.
- **Stock**: photos from Unsplash (cotton, yarn, fabric, folded tees, knit texture) and video from Pexels
  (knitting machine, yarn cones, sewing floors; one clip shot in a Bangladesh factory). Both free licences.

## CONFIRM with the client before going live

The site now uses the name **Green Life Knit Composite Ltd.** (client decision, 2026-12-20), matching the 2026
profile, and takes its content from that profile. The domain is still greenlifeknittex.com, and the current
greenlifeknittex.com site and its own profile say different things in several places:

| Item | On the new site (from the 2026 profile) | Current greenlifeknittex.com |
| --- | --- | --- |
| Directors | Abu Faisal Mosabber (MD), M A Al Hossain, Mahmud Fahmid Husain | Enamul Haq (Chairman), Mohammad Halim Biswas (MD), Mohammad Yousuf, Shamsul Karim |
| Factory address | Tongabari, Ashulia, Savar, Dhaka | RS Plot 874, Dewan Idris Road, Kathgora Bazar, Ashulia |
| Head office | House 16, Road 19, Sector 4, Uttara, Dhaka 1230 | Same as factory (Kathgora) |
| Email | info@greenlifebd.com | info@greenlifeknittex.com |
| Phone | +88 09612-451500, factory +88 09612-990088 | +8801758223355, +8801710621155 |
| People / capacity | 2,800 people, 15M pcs a year, USD 54M | 750 people, 9.5M pcs a year |
| Exports | USA, Europe, Canada | Denmark, Italy, Germany, Russia |

Also check:
- Spelling of **M A Al Hossain**: the photo file says "Hossain", the 2026 profile says "M A AL Hosayen".
- Director photos for Abu Faisal Mosabber and Mahmud Fahmid Husain are cut from the small profile cards,
  so they are soft. Better photos would help.
- Fabric list on /products (jersey, pique, rib, interlock, fleece, French terry...) is inferred from the
  machines and product photos, not stated in the profile.
- Client logos are the 36 shown on the current site. The 2026 profile lists another set (JAKO, s.Oliver,
  Kappa, Tom Tailor, Cortefiel, Scalpers...). Pick one list.
- Domain: the site is configured for greenlifeknittex.com (`company.web` in `site.ts`). Change it if the
  Knit Composite name gets its own domain.
- The inquiry form opens the visitor's email app until the Laravel endpoint exists.
