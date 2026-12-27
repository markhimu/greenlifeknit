// Every text, photo and video written into the pages, one object per page or shared block.
// Each top-level export is one "page section" in the admin panel (Pages & settings), edited there and served by
// GET /api/content; these values are the bundled defaults. Images are names in public/images (e.g. 'building')
// or full URLs of photos uploaded in the admin. Links are paths on this site (/about, /contact#inquiry).

/** Search engines and link previews. Each page has its own title and description below. */
export const seo = {
  siteName: 'Green Life Knit Composite Ltd.',
  description: 'Green Life Knit Composite Ltd. is a knit composite garment exporter in Ashulia, Dhaka: knitting, dyeing, printing, embroidery, washing and sewing under one roof, shipping to the USA, Europe and Canada.',
  shareImage: 'knitting-machine',
}

export const header = {
  inquiryLabel: 'Send an inquiry',
  inquiryLink: '/contact#inquiry',
  profileLabel: 'Company profile',
}

export const footer = {
  text: 'Knit composite garment manufacturer and exporter from Ashulia, Dhaka. Knitting, dyeing, printing, embroidery, washing and sewing, all under one roof since 2010.',
  profileLabel: 'Company profile (PDF)',
  menuTitle: 'Company',
  facilitiesTitle: 'Facilities',
  wordmark: 'Green Life',
  rights: 'All rights reserved.',
  backToTop: 'Back to top',
}

/** The green call-to-action band at the bottom of most pages. */
export const cta = {
  title: 'Planning your next knit programme?',
  text: 'Send us the tech pack or a reference sample. Our merchandising team replies with fabric options, a costing and a sampling date.',
  buttonLabel: 'Start an inquiry',
  buttonLink: '/contact#inquiry',
  image: 'knit-texture',
}

export const home = {
  seoTitle: 'Knit Composite Garment Manufacturer in Bangladesh',
  seoDescription: 'Green Life Knit Composite Ltd. is a knit composite garment exporter in Ashulia, Dhaka: knitting, dyeing, printing, embroidery, washing and sewing under one roof, shipping to the USA, Europe and Canada.',
  hero: {
    line1: 'Knit to finish,',
    line2: 'under one roof.',
    highlight: 'roof.',
    text: 'Knitting, dyeing, printing, embroidery, washing and sewing in our own factories in Ashulia, Dhaka. Knitwear for brands in the USA, Europe and Canada.',
    buttonLabel: 'See our facilities',
    buttonLink: '/facilities',
    profileLabel: 'Company profile',
    video: '/video/hero.mp4',
    poster: '/video/hero-poster.jpg',
  },
  intro: {
    title: 'A knitwear exporter that owns every step',
    text: 'Green Life Knit Composite Ltd. is a 100% export-oriented garment manufacturer. We knit, dye, print, embroider, wash and sew in our own factories in Ashulia, Dhaka, and ship finished knitwear to brands in the USA, Europe and Canada.',
    more: 'We make honest, well-made garments and fabric for the fashion and clothing industry. Working as a reliable supplier to global brands has let us find our own place in the export business, and we keep the same high standard of compliance in every concern of the group, however small. Buyers tell us that is one of the main reasons they stay.',
    buttonLabel: 'About Green Life',
    boardLabel: 'Meet the board',
    image: 'building',
    imageAlt: 'Green Life factory building in Ashulia',
    image2: 'showroom',
    image2Alt: 'Sample showroom and buyer meeting room',
    seal: 'ONE STOP KNIT SOLUTION \u2022 SINCE 2010 \u2022',
    sealBadge: 'GL',
  },
  capacities: {
    title: 'What our floors turn out every day',
    linkLabel: 'All facilities and machinery',
    tiles: [
      { value: '12,000', unit: 'kg / day', title: 'Knitting', image: 'knitting-machine', link: '/facilities#knitting' },
      { value: '12,000', unit: 'kg / day', title: 'Dyeing & finishing', image: 'dyeing', link: '/facilities#dyeing' },
      { value: '30,000', unit: 'pcs / day', title: 'Sewing & finishing', image: 'sewing', link: '/facilities#sewing' },
      { value: '20,000', unit: 'pcs / day', title: 'Embroidery', image: 'embroidery', link: '/facilities#embroidery' },
      { value: '11,500', unit: 'pcs / day', title: 'Garment washing', image: 'washing-machines', link: '/facilities#washing' },
      { value: '6', unit: 'M&R auto lines', title: 'Printing', image: 'auto-print', link: '/facilities#printing' },
      { value: '400', unit: 'samples / day', title: 'Sampling & cutting', image: 'cutting', link: '/facilities#sewing' },
      { value: 'ETP', unit: 'biological, on site', title: 'Water treatment', image: 'etp', link: '/facilities#etp' },
    ],
  },
  process: {
    title: 'From yarn cone to export carton',
    text: 'Eight steps, one compound. Keeping every process in-house is how we hold quality and lead times without waiting on outside mills.',
    steps: [
      { title: 'Yarn', text: 'Cotton, organic, recycled and blended yarn in from certified spinners.', image: 'yarn-rolls' },
      { title: 'Knitting', text: '36 circular and 12 flat knitting machines.', image: 'knitting-creel' },
      { title: 'Dyeing', text: 'Fabric dyeing, slitting and finishing.', image: 'slitter' },
      { title: 'Cutting', text: 'Marker, spreading and cutting tables.', image: 'cutting-2' },
      { title: 'Print & embroidery', text: 'Auto screen print and multi-head embroidery.', image: 'print-table' },
      { title: 'Sewing', text: 'Japanese lines: Brother, Pegasus, Juki, Kansai.', image: 'sewing-2' },
      { title: 'Washing', text: 'Garment wash, dye and dry process.', image: 'washing-line' },
      { title: 'Finishing & shipping', text: 'Ironing, inspection, packing and FOB / CIF shipment.', image: 'ironing' },
    ],
  },
  products: {
    title: 'Knitwear for men, women and kids',
    text: 'Hoodies, sweatshirts, tees, polos and lounge sets, made from our own knitted and dyed fabric and finished with print, embroidery or wash.',
    buttonLabel: 'View the product gallery',
  },
  green: {
    title: 'Certified fibre. Treated water. Safe floors.',
    text: 'Organic, recycled and Better Cotton programmes, a biological effluent treatment plant, and audits from amfori BSCI, WRAP, SMETA and RSC.',
    buttonLabel: 'Sustainability and compliance',
    video: '/video/yarn.mp4',
    poster: '/video/yarn-poster.jpg',
    badges: [
      { value: '19', label: 'Certifications and audits' },
      { value: 'ETP', label: 'Biological effluent treatment on site' },
      { value: '18+', label: 'Minimum age, verified' },
    ],
  },
  certifications: {
    title: 'Certified and audited by',
    linkLabel: 'See all certifications',
  },
  clients: {
    title: 'Brands we make for',
    text: 'Sportswear, fashion and family labels across Europe and North America order their knitwear from our lines.',
  },
  leadership: {
    title: 'Led by the people who built it',
    text: 'Our directors run the business day to day. Buyers work directly with the marketing and merchandising team, from the first costing to the shipment.',
    linkLabel: 'Board and management',
  },
}

export const about = {
  seoTitle: 'About Us, Vision and Leadership',
  seoDescription: 'Green Life Knit Composite Ltd.: a 100% export-oriented knit composite manufacturer in Ashulia, Dhaka since 2010. Our story, vision, quality mission, values and leadership.',
  hero: {
    title: 'Honest garments since 2010',
    text: 'A group of knit units on our own land in Ashulia, Dhaka, making garments for global brands since 2010.',
    image: 'building-gate',
    imageAlt: 'Green Life factory gate in Ashulia',
  },
  story: {
    title: 'Who we are',
    intro: 'Green Life Knit Composite Ltd. is a 100% export-oriented garment manufacturer. We knit, dye, print, embroider, wash and sew in our own factories in Ashulia, Dhaka, and ship finished knitwear to brands in the USA, Europe and Canada.',
    paragraphs: [
      'We make honest, well-made garments and fabric for the fashion and clothing industry. Working as a reliable supplier to global brands has let us find our own place in the export business, and we keep the same high standard of compliance in every concern of the group, however small. Buyers tell us that is one of the main reasons they stay.',
      'Our range covers men, women and kids, in apparel and accessories, and follows the market season by season. Since day one we have promised on-time delivery at the quality agreed. All of our factories stand on land the company owns, with a combined capacity of 15 million garments a year.',
    ],
    image: 'showroom',
    imageAlt: 'Green Life sample showroom and meeting room',
    image2: 'showroom-2',
    image2Alt: 'Buyer meeting room with garment racks',
    exportTitle: 'Exporting to',
  },
  timeline: {
    title: 'How the group grew',
    items: [
      { year: '2010', title: 'Knit composite unit opens', text: 'An "A" type knit composite factory on our own land in Ashulia: five storeys, knitting, dyeing and garments.' },
      { year: '2013', title: 'Green Life Embroidery', text: 'A complete embroidery unit for the group\u2019s own orders, with 48-hour sampling.' },
      { year: '2014', title: 'Green Life Auto Print', text: 'Six M&R automatic printing machines from the USA bring screen printing in-house.' },
      { year: '2016', title: 'Green Life Washing', text: 'Garment washing and dyeing on Yilmak and Jiang machines: front-loading, acid, enzyme and 3D effects.' },
      { year: 'Today', title: '2,800 people, 15M garments', text: 'Exporting to the USA, Europe and Canada with an annual turnover of USD 54 million.' },
    ],
  },
  vision: {
    title: 'Our vision',
    quote: 'To deliver the highest standards of quality products at the best price, to meet the needs of clients in a way that enriches their business, and to be the global export company admired for its people, products and trust.',
    points: [
      'Derive, develop and deliver quality garments within the agreed timeline.',
      'Be known for integrity, sustainability and responsibility to society and the planet.',
      'Earn the respect of investors, clients, communities and our own people, for the goals we reach and for how we reach them.',
    ],
  },
  mission: {
    title: 'Quality mission',
    intro: 'We are different in our approach, and we want that difference to show up as accuracy in every product. That is our quality mission:',
    points: [
      'Understand each customer closely and meet demands exactly as the buyer specifies.',
      'Grow our markets beyond the existing presence in the USA, Europe and Canada.',
      'Offer solutions across every part of apparel and ready-made garments.',
      'Do all of it with professionalism, planned merchandising, steady commitment and business ethics we do not bend.',
    ],
  },
  strengths: {
    title: 'Why buyers stay with us',
    image: 'ironing',
    imageAlt: 'Finishing and inspection in the ironing section',
    items: [
      { title: 'Experts at every stage', text: 'Raw materials, design and packaging are sourced, selected and executed under experts with years in the trade. Our quality inspectors follow every mandatory norm, so international standards hold at every stage. Garments are checked for design, finishing, colour fastness and every other detail.' },
      { title: 'Inspection you can verify', text: 'The technical team runs in-line and final inspection on world-renowned, state-of-the-art machines, and we can host third-party or buyer-nominated inspection to the customer\u2019s specification. Each order gets its own quality manager and a team of quality controllers.' },
      { title: 'Everything under one roof', text: 'Finish-line quality, competitive pricing and a delivery schedule that runs like clockwork. Customers get everything under one roof, customised as needed, delivered anywhere in the world.' },
    ],
  },
  values: {
    title: 'What we value',
    text: 'Our values and principles are the cornerstones of what we have built. We want to be ethical, socially responsible and a good citizen.',
    items: [
      { title: 'Integrity', text: 'We are honest with others and with ourselves. We accept responsibility, speak up and stand by what we believe, in a place where reliability and openness come first.' },
      { title: 'Trust', text: 'We comply fully with the letter and the spirit of the laws and rules that govern us. We value the relationships we have, the diversity of people and thought, and we weigh how our decisions affect those around us.' },
      { title: 'Ownership', text: 'Goals need leadership and cooperation across every team: ownership of actions, duties, compliance and the continuing development of our people.' },
      { title: 'Leadership', text: 'We put the interests of the company and its clients ahead of our own, and we help every employee give their best and grow their skills.' },
      { title: 'Entrepreneurship', text: 'A professional approach, new practices and sound decisions. We understand the risks in our business and never take actions that put the company in danger.' },
      { title: 'Passion for excellence', text: 'The competitive spirit of the market drives us. We have grown through individual excellence and we believe in teamwork to turn goals into results.' },
    ],
  },
  leadership: {
    boardTitle: 'Board of directors',
    managementTitle: 'Management',
  },
}

export const facilities = {
  seoTitle: 'Facilities: Knitting, Dyeing, Printing, Embroidery, Washing',
  seoDescription: 'Inside Green Life Knit Composite: 36 circular and 12 flat knitting machines, 12,000 kg/day dyeing, 30,000 pcs/day sewing, M&R auto print, embroidery, garment washing and a biological ETP.',
  hero: {
    title: 'Inside our factories',
    text: 'Knitting, dyeing, cutting, sewing, print, embroidery and washing, each with its own floor, its own team and its own machines.',
    image: 'knitting-floor',
    imageAlt: 'Knitting floor at Green Life',
  },
  unitLabel: 'Unit',
  machineryLabel: 'Machinery list',
  machineColumns: { type: 'Machine', model: 'Model / brand', qty: 'Qty', origin: 'Origin' },
  glance: {
    title: 'Company at a glance',
    text: 'Every factory stands on land the group owns. For audits and factory visits, contact the head office.',
    buttonLabel: 'Download company profile',
    rows: [
      { label: 'Head office', value: 'House 16, Road 19, Sector 4, Uttara, Dhaka 1230, Bangladesh' },
      { label: 'Factory', value: 'Tongabari, Ashulia, Savar, Dhaka, Bangladesh' },
      { label: 'Exports', value: 'USA, Europe, Canada' },
      { label: 'Bank', value: 'Al-Arafah Islami Bank Ltd.' },
      { label: 'Insurer', value: 'Takaful Islami Insurance Ltd.' },
      { label: 'Terms of sale', value: 'FOB / CIF, confirmed and irrevocable Letter of Credit, NFE' },
    ],
  },
}

export const productsPage = {
  seoTitle: 'Knitwear Product Gallery: Men, Women, Boys and Girls',
  seoDescription: 'Knit garments made by Green Life Knit Composite: hoodies, sweatshirts, T-shirts, polos and lounge sets for men, women, boys and girls.',
  hero: {
    title: 'Knitwear we make',
    text: 'Hoodies, sweatshirts, tees, polos and lounge sets for men, women and kids, made from fabric we knit and dye ourselves.',
    image: 'tshirts-folded',
    imageAlt: 'Folded knit T-shirts in several colours',
  },
  allLabel: 'All',
  moreLabel: 'Show more',
  fabrics: {
    title: 'Fabric from our own machines',
    text: '36 circular and 12 flat knitting machines turn out 12,000 kg of fabric a day, which is dyed and finished in the same compound before it reaches the cutting tables.',
    image: 'fabric-white',
    items: ['Single jersey', 'Pique', 'Rib', 'Interlock', 'Fleece', 'French terry', 'Slub and melange', 'Organic and recycled blends'],
  },
}

export const sustainability = {
  seoTitle: 'Sustainability, Compliance and Certifications',
  seoDescription: 'Green Life Knit Composite certifications and audits: amfori BSCI, WRAP, SMETA, RSC, CTPAT, OEKO-TEX, GOTS, GRS, OCS, RCS, Better Cotton, ZDHC Gateway, ISO 14001 and Higg Index. Our labour, safety and environment practices.',
  hero: {
    title: 'Made responsibly, and audited',
    text: 'Nineteen certifications and audits, a biological ETP on site and labour practices that follow the law of Bangladesh to the letter.',
    image: 'cotton-ripe',
    imageAlt: 'Ripe cotton field',
  },
  pillars: {
    title: 'Three things we hold ourselves to',
    items: [
      { icon: 'leaf', title: 'Responsible fibre', text: 'Organic (GOTS, OCS), recycled (GRS, RCS) and Better Cotton programmes, with certified material traced through to the finished garment.', image: 'cotton-ripe' },
      { icon: 'drop', title: 'Clean water', text: 'A biological effluent treatment plant handles water from dyeing and washing. Chemicals are managed to the ZDHC MRSL through Gateway.', image: 'etp' },
      { icon: 'users', title: 'Safe, fair workplaces', text: 'Audited by amfori BSCI, WRAP, SMETA and the RMG Sustainability Council. Wages, hours and age checks follow Bangladesh law.', image: 'sewing-2' },
    ],
  },
  certifications: {
    title: 'Certifications and audits',
    text: 'Certificates and audit reports are available to buyers on request. Contact the head office for current copies and scope.',
  },
  etp: {
    title: 'Water goes back cleaner',
    lead: 'Water from the dye house and the washing plant runs through our biological effluent treatment plant before discharge.',
    text: 'We hold the licences local regulation requires and comply with every environmental rule that applies to us. The plant sits in a planted courtyard inside the factory compound.',
    image: 'etp',
    imageAlt: 'Biological effluent treatment plant',
  },
  principles: {
    title: 'Guiding principles and practices',
    text: 'Our employees are our strongest asset. We keep every workplace safe, comfortable and productive, and we put the rules in writing.',
    items: [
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
    ],
  },
  welfare: {
    title: 'Health, safety and welfare',
    items: [
      'Full-time doctor and trained nurses with an on-site health centre',
      'MOU with a private medical centre for emergency care',
      'Good lighting, ventilation and pure drinking water',
      'Clear exits, unblocked walkways and firefighting equipment within reach',
      'Safety equipment for every job that needs it',
      'Dining hall and adequate toilets for all workers',
    ],
    image: 'sewing',
    imageAlt: 'Bright, well-lit sewing floor',
    image2: 'knitting-floor',
    image2Alt: 'Marked walkways and exit signs on the knitting floor',
  },
}

export const contact = {
  seoTitle: 'Contact Us and Send an Inquiry',
  seoDescription: 'Contact Green Life Knit Composite Ltd.: head office in Uttara, Dhaka and factory in Tongabari, Ashulia, Savar. Send a knitwear inquiry or request a sample.',
  hero: {
    title: 'Let\u2019s talk knitwear',
    text: 'Send a tech pack, a reference sample or just a question. Our marketing and merchandising team will come back to you with options and a sampling plan.',
    image: 'showroom-2',
    imageAlt: 'Green Life buyer meeting room',
  },
  directTitle: 'Direct contacts',
  faxLabel: 'fax',
  form: {
    title: 'Send an inquiry',
    text: 'Tell us what you need. Fields marked * are required.',
    name: 'Your name *',
    company: 'Company / brand *',
    email: 'Email *',
    phone: 'Phone',
    country: 'Country',
    product: 'Product',
    productPlaceholder: 'Choose one',
    extraOptions: ['Knit fabric only', 'Other'],
    quantity: 'Order quantity (pcs per style)',
    quantityPlaceholder: 'e.g. 5,000',
    message: 'Message *',
    messagePlaceholder: 'Fabric, GSM, prints, target price, delivery window...',
    submit: 'Send inquiry',
    sending: 'Sending...',
    success: 'Thank you. Your inquiry has reached our merchandising team and we will reply by email.',
    mailto: 'Your email app should open with the message ready to send.',
    error: 'The inquiry could not be sent. Please try again, or email us directly.',
  },
  mapTitle: 'Map of the Green Life factory in Ashulia',
  profileCard: {
    title: 'Company profile 2026',
    text: 'PDF, 22 pages',
  },
}

/** Small labels used across the site. */
export const labels = {
  breadcrumbHome: 'Home',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  pauseVideo: 'Pause background video',
  playVideo: 'Play background video',
  enlargePhoto: 'Enlarge photo',
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  skipToContent: 'Skip to content',
}

export const errorPage = {
  notFoundTitle: 'This page has dropped a stitch.',
  otherTitle: 'Something went wrong.',
  text: 'The page you were looking for has moved or never existed.',
  buttonLabel: 'Back to home',
  image: 'knitting-floor',
}
