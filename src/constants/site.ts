export const BRAND = {
  logoAlt: 'Twelve Trees Elements',
} as const

export const SITE = {
  name: 'Twelve Trees Elements',
  legalName: 'Twelve Trees Elements Pvt. Ltd.',
  phone: '+91 93266 23746',
  phoneHref: 'tel:+919326623746',
  whatsappHref: 'https://wa.me/919326623746',
  email: 'twelvetreeselements@gmail.com',
  emailHref: 'mailto:twelvetreeselements@gmail.com',
  address:
    'M13, 1st floor, APMC Market 2, Phase 2, Sector 19, Turbhe, Vashi, Navi Mumbai',
  /** Google Maps search for the address. Swap for the Business Profile link once there is one. */
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Twelve+Trees+Elements%2C+APMC+Market+2%2C+Sector+19%2C+Turbhe%2C+Vashi%2C+Navi+Mumbai',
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
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/about#services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Blog', href: '/blog' },
] as const

export const FOOTER_EXPLORE = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/work' },
  { label: 'Design Ideas', href: '/blog#design-ideas' },
  { label: 'Journal', href: '/blog' },
  // No FAQ page yet: these articles answer the common questions about hiring a designer.
  { label: 'FAQ', href: '/blog#working-with-a-designer' },
  { label: 'Contact', href: '/#contact' },
] as const

export const FOOTER_SERVICES = [
  { label: 'Turnkey Design & Execution', href: '/about#services' },
  { label: 'Interior Consultancy', href: '/about#services' },
  { label: 'Custom Furniture Design', href: '/work/bespoke-furniture' },
  { label: 'Complete or Partial Projects', href: '/about#services' },
] as const

export const MOBILE_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/about#services' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Blog', href: '/blog' },
] as const
