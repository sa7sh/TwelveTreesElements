export const BRAND = {
  logoAlt: 'Twelve Trees Elements',
} as const

export const SITE = {
  name: 'Twelve Trees Elements',
  legalName: 'Twelve Trees Elements Pvt. Ltd.',
  phone: '9326623746',
  phoneHref: 'tel:9326623746',
  email: 'twelvetreeselements@gmail.com',
  emailHref: 'mailto:twelvetreeselements@gmail.com',
  address:
    'M13, 1st floor, APMC Market 2, Phase 2, Sector 19, Turbhe, Vashi, Navi Mumbai',
} as const

/** Social profiles linked from the studio's published website. */
export const SOCIAL = {
  instagram: 'https://www.instagram.com/twelvetreeselements/',
  facebook: 'https://www.facebook.com/profile.php?id=100063931969380',
} as const

/** Work dropdown items (one page per portfolio category). */
export const WORK_NAV = [
  { label: 'Residential', href: '/work/residential' },
  { label: 'Commercial', href: '/work/commercial' },
  { label: 'Bespoke Furniture', href: '/work/bespoke-furniture' },
] as const

export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#philosophy' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Blog', href: '/blog' },
] as const

export const MOBILE_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Blog', href: '/blog' },
] as const
