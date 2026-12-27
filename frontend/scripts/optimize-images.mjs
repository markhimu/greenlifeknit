// Turns everything in raw/ into web-ready files in public/images and writes app/data/images.json.
//   npm run images
// Photos -> <name>.webp (max 1800px) + <name>-sm.webp (max 760px), sizes go into the manifest for <Pic>.
// Logos (clients, certifications) -> trimmed PNG/WebP on white, no srcset.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const OUT = 'public/images'
const MANIFEST = 'app/data/images.json'
for (const d of ['', '/products', '/clients', '/certs', '/people']) fs.mkdirSync(OUT + d, { recursive: true })

const manifest = {}
const photo = async (name, input, { maxW = 1800 } = {}) => {
  const base = sharp(input).rotate().flatten({ background: '#ffffff' })
  const big = await base.clone().resize({ width: maxW, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(path.join(OUT, `${name}.webp`))
  await base.clone().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(path.join(OUT, `${name}-sm.webp`))
  manifest[name] = { w: big.width, h: big.height }
}

// 1. Factory photos: raw/factory (from the two company profiles)
for (const f of fs.readdirSync('raw/factory')) await photo(f.replace(/\.\w+$/, ''), path.join('raw/factory', f))

// 2. Stock photos: raw/stock (unsplash.com, free licence)
for (const f of fs.readdirSync('raw/stock')) await photo(f.replace(/\.\w+$/, ''), path.join('raw/stock', f))

// 3. Unit pictures from the current website
await photo('unit-garments', 'raw/site/img_1.jpg')
await photo('unit-knitting', 'raw/site/img_2.jpg')
await photo('unit-printing', 'raw/site/img_3.jpg')

// 4. Product gallery: the client's photos in ../product image, sorted into men / women / boys / girls
//    by scripts/catalog.json (duplicates and photos with another brand's watermark are left out).
fs.rmSync(path.join(OUT, 'products'), { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'products'), { recursive: true })
const catalog = JSON.parse(fs.readFileSync('scripts/catalog.json', 'utf8'))
for (const item of catalog.items) {
  const input = path.join(catalog.source, item.file)
  const out = await sharp(input).rotate().resize({ width: 760 }).webp({ quality: 76, effort: 5 }).toFile(path.join(OUT, 'products', `${item.name}.webp`))
  await sharp(input).rotate().resize({ width: 380 }).webp({ quality: 72, effort: 5 }).toFile(path.join(OUT, 'products', `${item.name}-sm.webp`))
  manifest[`products/${item.name}`] = { w: out.width, h: out.height }
}

// 5. Client logos from the current website. Logos printed on black are inverted so all sit on white.
for (const f of fs.readdirSync('raw/clients')) {
  const file = path.join('raw/clients', f)
  const { dominant } = await sharp(file).flatten({ background: '#fff' }).stats()
  let img = sharp(file).flatten({ background: '#ffffff' })
  if (dominant.r + dominant.g + dominant.b < 120) img = img.negate({ alpha: false })
  const buf = await img.png().toBuffer()
  await sharp(buf).trim({ threshold: 18 }).resize(260, 110, { fit: 'inside' })
    .extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#ffffff' })
    .webp({ quality: 86 }).toFile(path.join(OUT, 'clients', f.replace(/\.\w+$/, '.webp')))
}

// 6. Certification logos (cut from the client's certification sheet by crop-sources.mjs)
for (const f of fs.readdirSync('raw/certs')) {
  await sharp(path.join('raw/certs', f)).trim({ threshold: 14 }).resize({ height: 150, withoutEnlargement: false })
    .webp({ quality: 88 }).toFile(path.join(OUT, 'certs', f.replace(/\.\w+$/, '.webp')))
}

// 7. People: 4:5 portraits cut from the client's photos (root folder), face and shoulders in frame.
fs.rmSync(path.join(OUT, 'people'), { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'people'), { recursive: true })
const portrait = async (name, input, box) => {
  const crop = await sharp(input).rotate().extract(box).toBuffer()
  const out = await sharp(crop).resize(640, 800, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 })
    .webp({ quality: 82 }).toFile(path.join(OUT, 'people', `${name}.webp`))
  await sharp(crop).resize(320, 400, { fit: 'cover' }).webp({ quality: 80 }).toFile(path.join(OUT, 'people', `${name}-sm.webp`))
  manifest[`people/${name}`] = { w: out.width, h: out.height }
}
await portrait('abu-faisal-mosabber', '../Managing Director Mr. Abu Faisal Mosabber.jpeg', { left: 350, top: 50, width: 440, height: 550 })
await portrait('murad-zaman', '../Deputy Managing Director - Brigadier General Murad Zaman (retd).jpeg', { left: 340, top: 430, width: 720, height: 900 })
await portrait('ma-al-hossain', '../M A AL Hossain - Director .png', { left: 10, top: 10, width: 530, height: 662 })
await portrait('mahmud-fahmid-husain', '../Director Mr. Mahmud Fahmid Husain.jpeg', { left: 160, top: 60, width: 560, height: 700 })

// 8. Logo (hi-res copy from the old company profile) + favicons
const logo = await sharp('raw/site/logo-hi.jpg').trim({ threshold: 20 }).png().toBuffer()
await sharp(logo).resize({ height: 220 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo.png'))
await sharp(logo).resize(64, 64, { fit: 'contain', background: '#ffffff' }).png().toFile('public/favicon.png')
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(logo).resize(150, 150, { fit: 'contain', background: '#ffffff' }).toBuffer(), gravity: 'center' }])
  .png().toFile('public/apple-touch-icon.png')

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${Object.keys(manifest).length} photos -> ${OUT}`)
