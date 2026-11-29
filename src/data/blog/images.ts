import type { BlogImage } from './types'

/**
 * Blog photography, curated from the `12t` folder and exported by
 * `scripts/optimize-blog-images.py`. Sizes below are the largest export.
 */
export const blogImages = {
  twoBhkCover: {
    name: '2bhk-tv-storage-wall-cover',
    widths: [800, 1200],
    width: 1200,
    height: 800,
    og: true,
    alt: 'Compact living room with a fluted TV wall, low walnut media console and lit glass display shelving',
  },
  twoBhkKitchen: {
    name: '2bhk-modular-kitchen',
    widths: [800],
    width: 800,
    height: 442,
    alt: 'L-shaped modular kitchen with rose-toned cabinets, built-in ovens and a glazed partition',
  },
  villaCover: {
    name: 'villa-dining-jaali-cover',
    widths: [800],
    width: 800,
    height: 533,
    og: true,
    alt: 'Villa dining area framed by a carved jaali arch, with a timber table, botanical wall panels and warm cove lighting',
  },
  villaDining: {
    name: 'villa-dining-area',
    widths: [800],
    width: 800,
    height: 1200,
    alt: 'Dining table in white stone set before a backlit fluted feature wall with a pooja niche',
  },
  apartmentCover: {
    name: 'apartment-marble-living-cover',
    widths: [800, 1200],
    width: 1200,
    height: 800,
    og: true,
    alt: 'Apartment living room with a book-matched marble TV wall, walnut panelling and blue velvet lounge chairs',
  },
  apartmentBedroom: {
    name: 'apartment-bedroom-retreat',
    widths: [800, 1200],
    width: 1200,
    height: 800,
    alt: 'Calm bedroom with an upholstered headboard, stone-finish wall panels and soft perimeter lighting',
  },
  turnkeyCover: {
    name: 'turnkey-entrance-joinery-cover',
    widths: [800, 1200, 1600],
    width: 1600,
    height: 1067,
    og: true,
    alt: 'Apartment entrance with custom shoe cabinets, an arched sage door and lit display niches',
  },
  turnkeyLiving: {
    name: 'turnkey-living-room',
    widths: [800],
    width: 800,
    height: 533,
    alt: 'Finished living room with textured white wall tiles, walnut panelling and a grey sofa by the window',
  },
  chooseCover: {
    name: 'choose-designer-dining-cover',
    widths: [800, 1200, 1600],
    width: 1600,
    height: 1067,
    og: true,
    alt: 'Four-seater dining area with patterned chairs, a white table top and a dark wood partition',
  },
  chooseMarbleWall: {
    name: 'choose-designer-marble-wall',
    widths: [800],
    width: 800,
    height: 533,
    alt: 'Marble-clad living wall with a walnut door panel and backlit shelving beside the TV',
  },
  investmentCover: {
    name: 'investment-living-room-cover',
    widths: [800, 1200, 1600],
    width: 1600,
    height: 1067,
    og: true,
    alt: 'Living room with a fluted grey sideboard, floating media unit and a sculptural wall feature',
  },
  trendsCover: {
    name: 'trends-warm-minimal-living-cover',
    widths: [800, 1200],
    width: 1200,
    height: 800,
    og: true,
    alt: 'Warm minimal living room with teal lounge chairs, stone side tables, sheer curtains and an indoor plant',
  },
} as const satisfies Record<string, BlogImage>

export const BLOG_IMAGE_BASE = '/images/blog'

export function imageSrc(image: BlogImage, width?: number) {
  const w = width ?? image.widths[image.widths.length - 1]
  return `${BLOG_IMAGE_BASE}/${image.name}-${w}.webp`
}

export function imageSrcSet(image: BlogImage) {
  return image.widths.map((w) => `${imageSrc(image, w)} ${w}w`).join(', ')
}

export function ogImagePath(image: BlogImage) {
  return image.og ? `${BLOG_IMAGE_BASE}/${image.name}-og.jpg` : imageSrc(image)
}
