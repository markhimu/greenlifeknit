import manifest from '~/data/images.json'

const sizes = manifest as Record<string, { w: number; h: number }>

/** A full URL (photo uploaded in the admin panel) or a path on this site, rather than an image name. */
export const isUrl = (s: string) => /^(https?:)?\/\//.test(s) || s.startsWith('/')

/** Image name ('building', 'products/men-001') or URL -> src. `small` picks the 760px copy when the site ships one. */
export const imgSrc = (name: string | null | undefined, small = false) => {
  if (!name) return ''
  if (isUrl(name)) return name
  return `/images/${name}${small && sizes[name] ? '-sm' : ''}.webp`
}

/** Width and height of a shipped photo, for layout; uploads fall back to a 3:2 guess (they are shown with object-fit). */
export const imgSize = (name: string) => sizes[name] ?? { w: 1600, h: 1067 }

/** True when the site ships a small copy of the photo (<name>-sm.webp). */
export const hasSmall = (name: string) => !isUrl(name) && !!sizes[name]

/** '+88 09612-451500' -> 'tel:+8809612451500' */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
