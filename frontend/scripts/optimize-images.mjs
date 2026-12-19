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

// 4. Products from the current website (1000 x 1333 floor shots). Some carry a phone-camera
//    watermark in the bottom-left corner, so every shot loses its bottom 7%.
for (const f of fs.readdirSync('raw/products')) {
  const name = f.replace(/\.\w+$/, '')
  const { width: w, height: h } = await sharp(path.join('raw/products', f)).metadata()
  const buf = await sharp(path.join('raw/products', f)).extract({ left: 0, top: 0, width: w, height: Math.round(h * 0.93) }).toBuffer()
  const out = await sharp(buf).resize({ width: 720 }).webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, 'products', `${name}.webp`))
  await sharp(buf).resize({ width: 380 }).webp({ quality: 70, effort: 5 }).toFile(path.join(OUT, 'products', `${name}-sm.webp`))
  manifest[`products/${name}`] = { w: out.width, h: out.height }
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

// 7. People: square portraits, shown as circles. The director cards are small scans, so the
//    faces are cut from inside the ovals and enlarged.
const cards = 'raw/site/other directors.jpeg'
const portrait = async (name, input, box) => {
  let img = sharp(input)
  if (box) img = sharp(await img.extract(box).toBuffer())
  await img.resize(400, 400, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.6 })
    .webp({ quality: 84 }).toFile(path.join(OUT, 'people', `${name}.webp`))
}
await portrait('abu-faisal-mosabber', cards, { left: 118, top: 270, width: 146, height: 146 })
await portrait('mahmud-fahmid-husain', cards, { left: 794, top: 262, width: 146, height: 146 })
await portrait('ma-al-hossain', 'raw/site/M A AL Hossain - Director .png', { left: 70, top: 90, width: 430, height: 430 })

// 8. Logo (hi-res copy from the old company profile) + favicons
const logo = await sharp('raw/site/logo-hi.jpg').trim({ threshold: 20 }).png().toBuffer()
await sharp(logo).resize({ height: 220 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo.png'))
await sharp(logo).resize(64, 64, { fit: 'contain', background: '#ffffff' }).png().toFile('public/favicon.png')
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(logo).resize(150, 150, { fit: 'contain', background: '#ffffff' }).toBuffer(), gravity: 'center' }])
  .png().toFile('public/apple-touch-icon.png')

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${Object.keys(manifest).length} photos -> ${OUT}`)
