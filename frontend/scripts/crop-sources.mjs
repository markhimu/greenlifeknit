// One-off: cuts the source pictures the client sent (PDF pages, certification sheet, director cards)
// into separate files under raw/. Run once: node scripts/crop-sources.mjs
import sharp from 'sharp'
import fs from 'node:fs'

const cut = async (src, [left, top, width, height], out) => {
  await sharp(src).extract({ left, top, width, height }).toFile(out)
}

// Certification sheet (raw/site/certification.jpeg)
const certs = {
  rsc: [86, 100, 340, 80], amfori: [432, 78, 178, 60], bsci: [432, 140, 182, 72], smeta: [632, 82, 182, 66],
  wrap: [816, 72, 100, 126], ctpat: [936, 86, 194, 68], 'oeko-step': [86, 212, 328, 116], 'oeko-100': [422, 224, 312, 100],
  bci: [738, 240, 180, 94], 'better-cotton': [920, 234, 208, 108], gots: [76, 336, 156, 142], 'ocs-100': [242, 346, 136, 138],
  'ocs-blended': [385, 346, 138, 138], grs: [532, 346, 262, 128], 'rcs-100': [812, 352, 136, 136], 'rcs-blended': [966, 356, 138, 136],
  gateway: [78, 530, 352, 138], iso: [458, 476, 186, 196], higg: [672, 522, 240, 146],
}
fs.mkdirSync('raw/certs', { recursive: true })
for (const [k, box] of Object.entries(certs)) await cut('raw/site/certification.jpeg', box, `raw/certs/${k}.png`)

// Photos from the 2026 profile pages (1239 x 1754 scans)
const P = (n) => `raw/pdf/full${n}.jpg`
fs.mkdirSync('raw/factory', { recursive: true })
const photos = {
  'showroom': [P('02'), [63, 300, 739, 461]],
  'showroom-2': [P('02'), [453, 966, 752, 479]],
  'building': [P('15'), [175, 296, 882, 530]],
  'building-gate': [P('15'), [174, 897, 876, 529]],
  'auto-print': [P('16'), [193, 232, 849, 530]],
  'sewing-floor-pdf': [P('16'), [186, 922, 780, 515]],
  'ironing-pdf': [P('17'), [186, 165, 912, 523]],
  'etp': [P('17'), [187, 848, 894, 520]],
  'dyeing': [P('18'), [193, 218, 838, 545]],
  'slitter': [P('18'), [197, 870, 839, 556]],
  'knitting-floor': [P('19'), [190, 127, 862, 553]],
  'knitting-machine': [P('19'), [199, 760, 770, 520]],
  'embroidery': [P('20'), [207, 125, 876, 556]],
  'washing-dryers': [P('20'), [197, 757, 863, 598]],
  'washing-line': [P('21'), [148, 150, 909, 611]],
  'washing-hydro': [P('21'), [148, 847, 894, 642]],
  'washing-machines': [P('22'), [148, 150, 904, 632]],
  'washing-sample': [P('22'), [148, 905, 905, 614]],
}
for (const [k, [src, box]] of Object.entries(photos)) await cut(src, box, `raw/factory/${k}.jpg`)

// Director cards (raw/site/other directors.jpeg): the oval portraits only
fs.mkdirSync('raw/people', { recursive: true })
const meta = await sharp('raw/site/other directors.jpeg').metadata()
console.log('directors sheet', meta.width, meta.height)
console.log('done')
