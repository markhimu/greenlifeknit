// All site copy and facts in one place. Sources:
//  - "Update Company Profile (GLKCL) 2026.pdf" (client folder): about text, vision, values, units, capacities, machinery, people
//  - greenlifeknittex.com (current site): product photos, client logos, tagline "One Stop Knit Solution"
// Anything marked CONFIRM differs between the two sources. See README.md.

export const company = {
  name: 'Green Life Knit Composite Ltd.',
  short: 'Green Life',
  tagline: 'One Stop Knit Solution',
  founded: 2010,
  web: 'greenlifeknittex.com',
  email: 'info@greenlifebd.com', // CONFIRM: current site uses info@greenlifeknittex.com
  phone: '+88 09612-451500',
  phoneHref: '+8809612451500',
  profilePdf: '/downloads/green-life-company-profile-2026.pdf',
  headOffice: {
    title: 'Head office',
    lines: ['House 16, Road 19, Sector 4', 'Uttara, Dhaka 1230, Bangladesh'],
    phone: '+88 09612-451500',
    phoneHref: '+8809612451500',
    email: 'info@greenlifebd.com',
  },
  factory: {
    title: 'Factory',
    lines: ['Tongabari, Ashulia', 'Savar, Dhaka, Bangladesh'], // CONFIRM: current site says Kathgora Bazar, Ashulia
    phone: '+88 09612-990088',
    phoneHref: '+8809612990088',
    fax: '+88 02 7913989',
    email: 'info@greenlifebd.com',
  },
  mapQuery: 'Tongabari, Ashulia, Savar, Dhaka',
  bank: 'Al-Arafah Islami Bank Ltd.',
  insurer: 'Takaful Islami Insurance Ltd.',
  terms: 'FOB / CIF, confirmed and irrevocable Letter of Credit, NFE',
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

export const about = {
  intro:
    'Green Life Knit Composite Ltd. is a 100% export-oriented garment manufacturer. We knit, dye, print, embroider, wash and sew in our own factories in Ashulia, Dhaka, and ship finished knitwear to brands in the USA, Europe and Canada.',
  body: [
    'We make honest, well-made garments and fabric for the fashion and clothing industry. Working as a reliable supplier to global brands has let us find our own place in the export business, and we keep the same high standard of compliance in every concern of the group, however small. Buyers tell us that is one of the main reasons they stay.',
    'Our range covers men, women and kids, in apparel and accessories, and follows the market season by season. Since day one we have promised on-time delivery at the quality agreed. All of our factories stand on land the company owns, with a combined capacity of 15 million garments a year.',
  ],
  vision:
    'To deliver the highest standards of quality products at the best price, to meet the needs of clients in a way that enriches their business, and to be the global export company admired for its people, products and trust.',
  visionPoints: [
    'Derive, develop and deliver quality garments within the agreed timeline.',
    'Be known for integrity, sustainability and responsibility to society and the planet.',
    'Earn the respect of investors, clients, communities and our own people, for the goals we reach and for how we reach them.',
  ],
  missionIntro:
    'We are different in our approach, and we want that difference to show up as accuracy in every product. That is our quality mission:',
  mission: [
    'Understand each customer closely and meet demands exactly as the buyer specifies.',
    'Grow our markets beyond the existing presence in the USA, Europe and Canada.',
    'Offer solutions across every part of apparel and ready-made garments.',
    'Do all of it with professionalism, planned merchandising, steady commitment and business ethics we do not bend.',
  ],
  strengths: [
    'Raw materials, design and packaging are sourced, selected and executed under experts with years in the trade. Our quality inspectors follow every mandatory norm, so international standards hold at every stage. Garments are checked for design, finishing, colour fastness and every other detail.',
    'The technical team runs in-line and final inspection on world-renowned, state-of-the-art machines, and we can host third-party or buyer-nominated inspection to the customer\u2019s specification. Each order gets its own quality manager and a team of quality controllers.',
    'Finish-line quality, competitive pricing and a delivery schedule that runs like clockwork. Customers get everything under one roof, customised as needed, delivered anywhere in the world.',
  ],
}

export const values = [
  { title: 'Integrity', text: 'We are honest with others and with ourselves. We accept responsibility, speak up and stand by what we believe, in a place where reliability and openness come first.' },
  { title: 'Trust', text: 'We comply fully with the letter and the spirit of the laws and rules that govern us. We value the relationships we have, the diversity of people and thought, and we weigh how our decisions affect those around us.' },
  { title: 'Ownership', text: 'Goals need leadership and cooperation across every team: ownership of actions, duties, compliance and the continuing development of our people.' },
  { title: 'Leadership', text: 'We put the interests of the company and its clients ahead of our own, and we help every employee give their best and grow their skills.' },
  { title: 'Entrepreneurship', text: 'A professional approach, new practices and sound decisions. We understand the risks in our business and never take actions that put the company in danger.' },
  { title: 'Passion for excellence', text: 'The competitive spirit of the market drives us. We have grown through individual excellence and we believe in teamwork to turn goals into results.' },
]

/** Company history, from the "Established" line of each unit in the 2026 profile. */
export const timeline = [
  { year: '2010', title: 'Knit composite unit opens', text: 'An "A" type knit composite factory on our own land in Ashulia: five storeys, knitting, dyeing and garments.' },
  { year: '2013', title: 'Green Life Embroidery', text: 'A complete embroidery unit for the group\u2019s own orders, with 48-hour sampling.' },
  { year: '2014', title: 'Green Life Auto Print', text: 'Six M&R automatic printing machines from the USA bring screen printing in-house.' },
  { year: '2016', title: 'Green Life Washing', text: 'Garment washing and dyeing on Yilmak and Jiang machines: front-loading, acid, enzyme and 3D effects.' },
  { year: 'Today', title: '2,800 people, 15M garments', text: 'Exporting to the USA, Europe and Canada with an annual turnover of USD 54 million.' },
]

/** Capacity tiles on the home page. Figures from the unit tables in the 2026 profile. */
export const capacities = [
  { id: 'knitting', value: '12,000', unit: 'kg / day', title: 'Knitting', img: 'knitting-machine' },
  { id: 'dyeing', value: '12,000', unit: 'kg / day', title: 'Dyeing & finishing', img: 'dyeing' },
  { id: 'sewing', value: '30,000', unit: 'pcs / day', title: 'Sewing & finishing', img: 'sewing' },
  { id: 'embroidery', value: '20,000', unit: 'pcs / day', title: 'Embroidery', img: 'embroidery' },
  { id: 'washing', value: '11,500', unit: 'pcs / day', title: 'Garment washing', img: 'washing-machines' },
  { id: 'printing', value: '6', unit: 'M&R auto lines', title: 'Printing', img: 'auto-print' },
  { id: 'cutting', value: '400', unit: 'samples / day', title: 'Sampling & cutting', img: 'cutting' },
  { id: 'etp', value: 'ETP', unit: 'biological, on site', title: 'Water treatment', img: 'etp' },
]

export const processSteps = [
  { title: 'Yarn', text: 'Cotton, organic, recycled and blended yarn in from certified spinners.' },
  { title: 'Knitting', text: '36 circular and 12 flat knitting machines.' },
  { title: 'Dyeing', text: 'Fabric dyeing, slitting and finishing.' },
  { title: 'Cutting', text: 'Marker, spreading and cutting tables.' },
  { title: 'Print & embroidery', text: 'Auto screen print and multi-head embroidery.' },
  { title: 'Sewing', text: 'Japanese lines: Brother, Pegasus, Juki, Kansai.' },
  { title: 'Washing', text: 'Garment wash, dye and dry process.' },
  { title: 'Finishing & shipping', text: 'Ironing, inspection, packing and FOB / CIF shipment.' },
]

type Row = [string, string]
type Machine = { type: string; model: string; qty?: string; origin: string }
export type Unit = {
  id: string
  name: string
  title: string
  summary: string
  photos: { name: string; alt: string }[]
  facts: Row[]
  machines?: Machine[]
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
      ['Legal status', '"A" type knit composite unit'],
      ['Established', '2010'],
      ['People', '2,800'],
      ['Building', 'Self-owned 5-storey complex, 25,000 sq ft floor space'],
      ['Machines', '36 circular knitting + 12 flat knitting machines'],
      ['Knitting capacity', '12,000 kg / day'],
      ['Dyeing capacity', '12,000 kg / day'],
      ['Garments', '30,000 pcs / day'],
      ['Sampling', '400 pcs / day, 45-day sample lead time'],
      ['Production lead time', '90 days'],
      ['Turnover', 'USD 36 million / year'],
    ],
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
      ['Product range', 'All kinds of knit fabric and knit fabric dyeing'],
      ['Capacity', '12,000 kg / day'],
      ['Process', 'Dyeing, slitting and finishing'],
    ],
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
      ['Capacity', '30,000 pcs / day'],
      ['Sampling', '400 pcs / day'],
      ['Inspection', 'In-line and final, third-party or buyer-nominated on request'],
      ['Terms of sale', 'FOB / CIF, confirmed and irrevocable L/C, NFE'],
    ],
    machines: [
      { type: 'Brother: auto & manual plain machine, bartack, button stitch, hole', model: 'S-6200A-403, S-1110A-3, KE-430F-0, BE-438F', origin: 'Japan' },
      { type: 'Pegasus: flat lock medium, small cylinder, overlock, flat bar, bartack', model: 'W600 Plus, W200 Plus, MX series, W1500N, M/700', origin: 'Japan' },
      { type: 'Kansai Special', model: 'DFB-1404 PMD TS, 312D HW-20', origin: 'Japan' },
      { type: 'Hashima: thread re-winding, needle detector', model: 'HW-20C, HN 770-G', origin: 'Japan' },
      { type: 'Nisho: iron, thread suction, spot removing, picoting', model: 'NH-6162, NH-TS5600AM, NH-602AS, NK1302-4W', origin: 'Japan' },
      { type: 'Naomoto: steam iron', model: 'HSL-620', origin: 'Japan' },
      { type: 'Kansai', model: 'DFB-1404PSF', origin: 'Japan' },
      { type: 'MAX: fusing machine', model: '450 CS', origin: 'Japan' },
      { type: 'Yamada: pull test machine', model: 'FB-30K', origin: 'Japan' },
      { type: 'KM: cutting machine', model: 'KS-AUV', origin: 'Japan' },
      { type: 'Hikari: bartack', model: 'HK-430 DH', origin: 'Taiwan' },
      { type: 'Juki: overlock', model: '6700', origin: 'Japan' },
      { type: 'Oshima: iron table', model: 'OPB-77A', origin: 'Japan' },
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
      ['Established', '2014'],
      ['People', '270'],
      ['Nature of business', 'Complete auto print solution for the group'],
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
      ['Established', '2013'],
      ['People', '110'],
      ['Production capacity', '20,000 pcs / day'],
      ['Sampling', '10\u201315 pcs / day, 48-hour lead time'],
      ['Lead time', '60\u201390 days from order confirmation'],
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
      ['Established', '2016'],
      ['People', '120'],
      ['Production capacity', '11,500 pcs / day'],
      ['Sampling', '100\u2013150 pcs / day, 48-hour lead time'],
      ['Lead time', '60\u201390 days from order confirmation'],
      ['Turnover', 'USD 18 million / year'],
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
      ['Type', 'Biological ETP'],
      ['Licensing', 'As mandated by local environmental regulation'],
    ],
  },
]

export type ProductCat = 'polo' | 'tee' | 'hoodie'
export const productCats: { id: ProductCat; label: string; text: string }[] = [
  { id: 'polo', label: 'Polo shirts', text: 'Pique and jersey polos: solid, striped, printed and colour-blocked, with knitted or woven collars.' },
  { id: 'tee', label: 'T-shirts', text: 'Single jersey tees with screen print, photo print, foil and embroidery, for men, women and kids.' },
  { id: 'hoodie', label: 'Hoodies & sweats', text: 'Fleece and French terry hoodies, zip-through jackets, track tops and crew-neck sweatshirts, brushed, washed or dyed to order.' },
]

/** Product shots from the current site (knit-1 \u2026 knit-44), grouped by type. */
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
export const products: { img: string; cat: ProductCat }[] = [
  ...range(1, 14).map((n) => ({ img: `knit-${n}`, cat: 'polo' as const })),
  ...range(15, 28).map((n) => ({ img: `knit-${n}`, cat: 'tee' as const })),
  ...range(29, 44).map((n) => ({ img: `knit-${n}`, cat: 'hoodie' as const })),
]

export const certifications = [
  { file: 'rsc', name: 'RMG Sustainability Council' },
  { file: 'amfori', name: 'amfori' },
  { file: 'bsci', name: 'amfori BSCI' },
  { file: 'smeta', name: 'Sedex SMETA' },
  { file: 'wrap', name: 'WRAP' },
  { file: 'ctpat', name: 'CTPAT' },
  { file: 'oeko-100', name: 'OEKO-TEX Standard 100' },
  { file: 'oeko-step', name: 'OEKO-TEX STeP' },
  { file: 'gots', name: 'Global Organic Textile Standard' },
  { file: 'ocs-100', name: 'Organic Content Standard 100' },
  { file: 'ocs-blended', name: 'Organic Content Standard Blended' },
  { file: 'grs', name: 'Global Recycled Standard' },
  { file: 'rcs-100', name: 'Recycled Claim Standard 100' },
  { file: 'rcs-blended', name: 'Recycled Claim Standard Blended' },
  { file: 'bci', name: 'Better Cotton Initiative' },
  { file: 'better-cotton', name: 'Better Cotton' },
  { file: 'gateway', name: 'ZDHC Gateway' },
  { file: 'iso', name: 'ISO 14001:2015' },
  { file: 'higg', name: 'Higg Index' },
]

/** Client logos from the current site, public/images/clients/client-N.webp */
export const clients = range(1, 36).map((n) => `client-${n}`)

export const directors = [
  { name: 'Abu Faisal Mosabber', role: 'Managing Director', img: 'abu-faisal-mosabber', email: 'saimon@greenlifebd.com' },
  { name: 'M A Al Hossain', role: 'Director', img: 'ma-al-hossain', email: 'dolon@greenlifebd.com' }, // CONFIRM spelling: profile says "M A AL Hosayen"
  { name: 'Mahmud Fahmid Husain', role: 'Director', img: 'mahmud-fahmid-husain', email: 'fahmid.husain@greenlifebd.com' },
]

export const management = [
  { name: 'Asaduzzaman', role: 'Executive Director, Marketing & Merchandising', phone: '+88 01810-020208', phoneHref: '+8801810020208' },
  { name: 'R.U.M Shaikat', role: 'General Manager, Green Life Washing', phone: '+88 01713-047982', phoneHref: '+8801713047982', email: 'shaikat@greenlifebd.com' },
]

export const principles = [
  { title: 'Legal', text: 'As a group of companies we keep every legal and statutory requirement of the People\u2019s Republic of Bangladesh.' },
  { title: 'Employment', text: 'Minimum wages, working hours, overtime and related terms follow the prevailing laws of Bangladesh.' },
  { title: 'Records', text: 'Attendance, pay slips, leave and other records are kept for every worker, so both sides can see them.' },
  { title: 'Child labour', text: 'Prohibited in all factories. No one under 18 is employed: birth certificates, a doctor\u2019s age assessment and physical appearance are checked before any offer.' },
  { title: 'Forced labour', text: 'Forced or bonded labour of any kind is strictly prohibited.' },
  { title: 'Equal opportunity', text: 'Equal opportunity regardless of race, religion, creed, colour, sex, age or national origin. Pregnancy tests before hiring are prohibited.' },
  { title: 'Security', text: 'Access control, physical, procedural and personnel security, with training for everyone. Unauthorised access to the premises is prevented.' },
  { title: 'Right of association', text: 'Workers may form lawful associations.' },
  { title: 'Harassment and abuse', text: 'Not tolerated anywhere in the factory and acted on immediately. Management takes every grievance seriously.' },
  { title: 'Incentives and promotion', text: 'Existing employees get the first chance at career growth.' },
  { title: 'Environment quality', text: 'We hold every licence local regulation requires and comply with all environmental rules.' },
]

export const welfare = [
  'Full-time doctor and trained nurses with an on-site health centre',
  'MOU with a private medical centre for emergency care',
  'Good lighting, ventilation and pure drinking water',
  'Clear exits, unblocked walkways and firefighting equipment within reach',
  'Safety equipment for every job that needs it',
  'Dining hall and adequate toilets for all workers',
]
