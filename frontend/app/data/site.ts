// Company facts and the website's lists (products, factory units, certifications, clients, people).
// These are the bundled defaults: when the admin panel's API is set (NUXT_PUBLIC_API_BASE) its content replaces
// them on every page request (see utils/cms.ts). Page copy lives in data/pages.ts.
// Sources: "Update Company Profile (GLKCL) 2026.pdf" (about text, units, capacities, machinery, people),
// the client's product and portrait photos, and greenlifeknittex.com (client logos, tagline).

export const company = {
  name: 'Green Life Knit Composite Ltd.',
  short: 'Green Life',
  tagline: 'One Stop Knit Solution',
  logo: '/images/logo.png',
  favicon: '/favicon.png',
  logoLine1: 'Green Life Knit',
  logoLine2: 'Composite Ltd.',
  founded: 2010,
  web: 'greenlifeknittex.com',
  email: 'info@greenlifebd.com',
  phone: '+88 09612-451500',
  location: 'Ashulia, Savar, Dhaka',
  profilePdf: '/downloads/green-life-company-profile-2026.pdf',
  offices: [
    {
      title: 'Head office',
      lines: ['House 16, Road 19, Sector 4', 'Uttara, Dhaka 1230, Bangladesh'],
      phone: '+88 09612-451500',
      fax: '',
      email: 'info@greenlifebd.com',
    },
    {
      title: 'Factory',
      lines: ['Tongabari, Ashulia', 'Savar, Dhaka, Bangladesh'],
      phone: '+88 09612-990088',
      fax: '+88 02 7913989',
      email: 'info@greenlifebd.com',
    },
  ],
  mapQuery: 'Tongabari, Ashulia, Savar, Dhaka',
  markets: ['USA', 'Europe', 'Canada'],
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Products', to: '/products' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Contact', to: '/contact' },
]

/** Headline numbers. Group totals from page 2 of the 2026 profile. */
export const stats = [
  { value: '2010', label: 'Year established' },
  { value: '2,800', label: 'People on our floors' },
  { value: '15M', label: 'Garments a year' },
  { value: '$54M', label: 'Annual turnover (USD)' },
]

export type Unit = {
  id: string
  name: string
  title: string
  summary: string
  photos: { name: string; alt: string }[]
  facts: { label: string; value: string }[]
  machines: { type: string; model: string; qty: string; origin: string }[]
}

export const units: Unit[] = [
  {
    id: 'knitting',
    name: 'Knit composite unit',
    title: 'Knitting, dyeing & garments',
    summary: 'Our main factory, opened in 2010: a self-owned five-storey complex where yarn becomes fabric and fabric becomes finished garments. Knitting, dyeing, cutting, sewing, ironing and packing all run under one roof.',
    photos: [
      { name: 'knitting-machine', alt: 'Circular knitting machine with yarn creel' },
      { name: 'knitting-creel', alt: 'Yarn cones loaded on a circular knitting machine' },
      { name: 'knitting-floor', alt: 'Knitting floor with marked walkways' },
    ],
    facts: [
      { label: 'Legal status', value: '"A" type knit composite unit' },
      { label: 'Established', value: '2010' },
      { label: 'People', value: '2,800' },
      { label: 'Building', value: 'Self-owned 5-storey complex, 25,000 sq ft floor space' },
      { label: 'Machines', value: '36 circular knitting + 12 flat knitting machines' },
      { label: 'Knitting capacity', value: '12,000 kg / day' },
      { label: 'Dyeing capacity', value: '12,000 kg / day' },
      { label: 'Garments', value: '30,000 pcs / day' },
      { label: 'Sampling', value: '400 pcs / day, 45-day sample lead time' },
      { label: 'Production lead time', value: '90 days' },
      { label: 'Turnover', value: 'USD 36 million / year' },
    ],
    machines: [],
  },
  {
    id: 'dyeing',
    name: 'Knit composite unit',
    title: 'Dyeing & finishing',
    summary: 'Knit fabric is dyed in high-temperature dyeing machines, then slit, opened and finished before it goes to cutting. All kinds of knit fabric dyeing are handled in-house.',
    photos: [
      { name: 'dyeing', alt: 'Fabric dyeing machines' },
      { name: 'slitter', alt: 'Slitter machine opening lime green knit fabric' },
    ],
    facts: [
      { label: 'Product range', value: 'All kinds of knit fabric and knit fabric dyeing' },
      { label: 'Capacity', value: '12,000 kg / day' },
      { label: 'Process', value: 'Dyeing, slitting and finishing' },
    ],
    machines: [],
  },
  {
    id: 'sewing',
    name: 'Knit composite unit',
    title: 'Cutting, sewing & finishing',
    summary: 'Cutting tables, long sewing lines and a separate ironing and finishing hall. The sewing floor runs almost entirely on Japanese machines.',
    photos: [
      { name: 'sewing', alt: 'Sewing lines on the garments floor' },
      { name: 'cutting', alt: 'Cutting section with spreading tables' },
      { name: 'cutting-2', alt: 'Fabric being laid on a cutting table' },
      { name: 'sewing-2', alt: 'Operators on a sewing line' },
      { name: 'ironing', alt: 'Ironing and finishing section' },
    ],
    facts: [
      { label: 'Capacity', value: '30,000 pcs / day' },
      { label: 'Sampling', value: '400 pcs / day' },
      { label: 'Inspection', value: 'In-line and final, third-party or buyer-nominated on request' },
      { label: 'Terms of sale', value: 'FOB / CIF, confirmed and irrevocable L/C, NFE' },
    ],
    machines: [
      { type: 'Brother: auto & manual plain machine, bartack, button stitch, hole', model: 'S-6200A-403, S-1110A-3, KE-430F-0, BE-438F', qty: '', origin: 'Japan' },
      { type: 'Pegasus: flat lock medium, small cylinder, overlock, flat bar, bartack', model: 'W600 Plus, W200 Plus, MX series, W1500N, M/700', qty: '', origin: 'Japan' },
      { type: 'Kansai Special', model: 'DFB-1404 PMD TS, 312D HW-20', qty: '', origin: 'Japan' },
      { type: 'Hashima: thread re-winding, needle detector', model: 'HW-20C, HN 770-G', qty: '', origin: 'Japan' },
      { type: 'Nisho: iron, thread suction, spot removing, picoting', model: 'NH-6162, NH-TS5600AM, NH-602AS, NK1302-4W', qty: '', origin: 'Japan' },
      { type: 'Naomoto: steam iron', model: 'HSL-620', qty: '', origin: 'Japan' },
      { type: 'Kansai', model: 'DFB-1404PSF', qty: '', origin: 'Japan' },
      { type: 'MAX: fusing machine', model: '450 CS', qty: '', origin: 'Japan' },
      { type: 'Yamada: pull test machine', model: 'FB-30K', qty: '', origin: 'Japan' },
      { type: 'KM: cutting machine', model: 'KS-AUV', qty: '', origin: 'Japan' },
      { type: 'Hikari: bartack', model: 'HK-430 DH', qty: '', origin: 'Taiwan' },
      { type: 'Juki: overlock', model: '6700', qty: '', origin: 'Japan' },
      { type: 'Oshima: iron table', model: 'OPB-77A', qty: '', origin: 'Japan' },
    ],
  },
  {
    id: 'printing',
    name: 'Green Life Auto Print',
    title: 'Automatic screen printing',
    summary: 'Our print unit has run since 2014 with 270 people, serving every order in the group. Six automatic M&R carousels, with digital exposing and automatic screen rinsing.',
    photos: [
      { name: 'auto-print', alt: 'M&R automatic carousel printing machine' },
      { name: 'print-table', alt: 'Printed panels on the print tables' },
    ],
    facts: [
      { label: 'Established', value: '2014' },
      { label: 'People', value: '270' },
      { label: 'Nature of business', value: 'Complete auto print solution for the group' },
    ],
    machines: [
      { type: 'Auto printing machine', model: 'M&R', qty: '06', origin: 'USA' },
      { type: 'Digital expose machine', model: 'M&R', qty: '01', origin: 'USA' },
      { type: 'Auto rinse machine', model: 'M&R', qty: '01', origin: 'USA' },
    ],
  },
  {
    id: 'embroidery',
    name: 'Green Life Embroidery',
    title: 'Embroidery',
    summary: 'A complete embroidery unit since 2013. Special machines and trained operators turn samples around in 48 hours.',
    photos: [{ name: 'embroidery', alt: 'Multi-head embroidery machines in rows' }],
    facts: [
      { label: 'Established', value: '2013' },
      { label: 'People', value: '110' },
      { label: 'Production capacity', value: '20,000 pcs / day' },
      { label: 'Sampling', value: '10\u201315 pcs / day, 48-hour lead time' },
      { label: 'Lead time', value: '60\u201390 days from order confirmation' },
    ],
    machines: [{ type: 'BF multi-head embroidery', model: 'BF-9 needle', qty: '15', origin: 'China' }],
  },
  {
    id: 'washing',
    name: 'Green Life Washing',
    title: 'Garment washing & dyeing',
    summary: 'Opened in 2016 for all kinds of garment washing and dyeing: front-loading washers and dryers from Turkey, belly and acid wash, deep dyeing, PP chambers and 3D machines.',
    photos: [
      { name: 'washing-machines', alt: 'Yilmak front-loading washing machines' },
      { name: 'washing-dryers', alt: 'Front-loading dryers in the washing plant' },
      { name: 'washing-line', alt: 'Belly wash machines' },
      { name: 'washing-hydro', alt: 'Hydro extractors' },
      { name: 'washing-sample', alt: 'Sample washing room' },
    ],
    facts: [
      { label: 'Established', value: '2016' },
      { label: 'People', value: '120' },
      { label: 'Production capacity', value: '11,500 pcs / day' },
      { label: 'Sampling', value: '100\u2013150 pcs / day, 48-hour lead time' },
      { label: 'Lead time', value: '60\u201390 days from order confirmation' },
      { label: 'Turnover', value: 'USD 18 million / year' },
    ],
    machines: [
      { type: 'Front loading washing', model: 'Yilmak', qty: '05', origin: 'Turkey' },
      { type: 'Belly wash', model: 'Jiang', qty: '04', origin: 'China' },
      { type: 'Acid wash', model: 'Jiang', qty: '01', origin: 'China' },
      { type: 'Acid wash', model: 'Team Star', qty: '01', origin: 'Bangladesh' },
      { type: 'Front loading dryer', model: 'Yilmak', qty: '06', origin: 'Turkey' },
      { type: 'Hydro', model: 'Jiang', qty: '03', origin: 'China' },
      { type: 'Deep dyeing', model: 'Jiang', qty: '02', origin: 'China' },
      { type: 'Sample wash', model: 'Yilmak', qty: '04', origin: 'Turkey' },
      { type: 'Sample dryer', model: 'Yilmak', qty: '02', origin: 'Turkey' },
      { type: 'Sample hydro', model: 'Jiang', qty: '01', origin: 'China' },
      { type: 'Conveyor oven (dry process)', model: 'Jiang', qty: '01', origin: 'China' },
      { type: 'PP chamber', model: 'Jiang', qty: '03', origin: 'China' },
      { type: '3D machine', model: 'Jiang', qty: '03', origin: 'China' },
    ],
  },
  {
    id: 'etp',
    name: 'Environment',
    title: 'Biological effluent treatment',
    summary: 'Water from dyeing and washing goes through our biological effluent treatment plant before it leaves the site. The ETP sits in a landscaped courtyard inside the factory compound.',
    photos: [{ name: 'etp', alt: 'Biological effluent treatment plant in the factory courtyard' }],
    facts: [
      { label: 'Type', value: 'Biological ETP' },
      { label: 'Licensing', value: 'As mandated by local environmental regulation' },
    ],
    machines: [],
  },
]

/** Product gallery categories. `cover` and `hover` are the two photos on the home page card. */
export type ProductCat = { id: string; label: string; singular: string; text: string; cover: string; hover: string }
export const productCats: ProductCat[] = [
  { id: 'men', label: 'Men', singular: 'Menswear', text: 'Hoodies, zip jackets, sweatshirts, polos and printed tees in fleece, French terry, pique and jersey.', cover: 'products/men-002', hover: 'products/men-049' },
  { id: 'women', label: 'Women', singular: 'Womenswear', text: 'Tees, tops, sweatshirts and lounge sets: printed, embroidered, washed or dyed to order.', cover: 'products/women-002', hover: 'products/women-013' },
  { id: 'boys', label: 'Boys', singular: 'Boys', text: 'Graphic tees, hoodies, sweat sets and polos for kids and teens.', cover: 'products/boys-013', hover: 'products/boys-018' },
  { id: 'girls', label: 'Girls', singular: 'Girls', text: 'Printed tees, sweatshirts, shorts and co-ord sets for girls.', cover: 'products/girls-004', hover: 'products/girls-019' },
]

/** The client's product photos (see scripts/catalog.json), public/images/products/<cat>-NNN.webp */
const pad = (n: number) => String(n).padStart(3, '0')
const shots = (cat: string, count: number) => Array.from({ length: count }, (_, i) => ({ img: `products/${cat}-${pad(i + 1)}`, cat, title: '' }))
export const products: { img: string; cat: string; title: string }[] = [
  ...shots('men', 60),
  ...shots('women', 93),
  ...shots('boys', 29),
  ...shots('girls', 29),
]

export const certifications = [
  { logo: 'certs/rsc', name: 'RMG Sustainability Council' },
  { logo: 'certs/amfori', name: 'amfori' },
  { logo: 'certs/bsci', name: 'amfori BSCI' },
  { logo: 'certs/smeta', name: 'Sedex SMETA' },
  { logo: 'certs/wrap', name: 'WRAP' },
  { logo: 'certs/ctpat', name: 'CTPAT' },
  { logo: 'certs/oeko-100', name: 'OEKO-TEX Standard 100' },
  { logo: 'certs/oeko-step', name: 'OEKO-TEX STeP' },
  { logo: 'certs/gots', name: 'Global Organic Textile Standard' },
  { logo: 'certs/ocs-100', name: 'Organic Content Standard 100' },
  { logo: 'certs/ocs-blended', name: 'Organic Content Standard Blended' },
  { logo: 'certs/grs', name: 'Global Recycled Standard' },
  { logo: 'certs/rcs-100', name: 'Recycled Claim Standard 100' },
  { logo: 'certs/rcs-blended', name: 'Recycled Claim Standard Blended' },
  { logo: 'certs/bci', name: 'Better Cotton Initiative' },
  { logo: 'certs/better-cotton', name: 'Better Cotton' },
  { logo: 'certs/gateway', name: 'ZDHC Gateway' },
  { logo: 'certs/iso', name: 'ISO 14001:2015' },
  { logo: 'certs/higg', name: 'Higg Index' },
]

/** Client logos from the current site, public/images/clients/client-N.webp */
export const clients = Array.from({ length: 36 }, (_, i) => ({ logo: `clients/client-${i + 1}`, name: '' }))

/** Board (with portraits) and management (direct contacts). */
export type Person = { name: string; role: string; group: 'board' | 'management'; img: string; email: string; phone: string }
export const people: Person[] = [
  { name: 'Abu Faisal Mosabber', role: 'Managing Director', group: 'board', img: 'people/abu-faisal-mosabber', email: 'saimon@greenlifebd.com', phone: '' },
  { name: 'Brigadier General Murad Zaman (retd)', role: 'Deputy Managing Director', group: 'board', img: 'people/murad-zaman', email: '', phone: '' },
  { name: 'M A Al Hossain', role: 'Director', group: 'board', img: 'people/ma-al-hossain', email: 'dolon@greenlifebd.com', phone: '' },
  { name: 'Mahmud Fahmid Husain', role: 'Director', group: 'board', img: 'people/mahmud-fahmid-husain', email: 'fahmid.husain@greenlifebd.com', phone: '' },
  { name: 'Asaduzzaman', role: 'Executive Director, Marketing & Merchandising', group: 'management', img: '', email: '', phone: '+88 01810-020208' },
  { name: 'R.U.M Shaikat', role: 'General Manager, Green Life Washing', group: 'management', img: '', email: 'shaikat@greenlifebd.com', phone: '+88 01713-047982' },
]
