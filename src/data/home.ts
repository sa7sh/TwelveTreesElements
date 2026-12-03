import materialsImage from '../assets/photography/materials.webp'
import craftImage from '../assets/photography/craft.webp'
import { projectImages } from './projects'
import { getWorkCategory, workPath, type WorkCategorySlug, type WorkImage } from './work'

export { featuredProjects } from './projects'
export type {
  FeaturedProject,
  HomepageProjectChapter,
  ProjectMood,
} from './projects'

export const images = {
  hero: projectImages.projectAOpening,
  projectA: projectImages.projectA,
  projectB: projectImages.projectB,
  projectC: projectImages.projectC,
  philosophyDetail: materialsImage,
  craftDetail: craftImage,
} as const

export const imageAlts = {
  philosophyDetail:
    'Close view of custom wardrobe doors with woven cane panels, warm stone frames, and slim black pulls',
  craftDetail:
    'Custom living-room media wall with fluted peach paneling, dark wood console, and an illuminated display cabinet',
} as const

export const services = [
  {
    index: '01',
    title: 'Turnkey Design & Execution',
    definition:
      'From concept through finished space with one accountable studio.',
    editorialTitle: 'Complete interiors',
    editorialDefinition:
      'One coherent vision carried from the first spatial idea to the finished room, with design intent protected throughout the making.',
    inclusions: [
      'Space planning & 3D',
      'Materials & finishes',
      'Civil / electrical / plumbing coordination',
      'Lighting, flooring & ceilings',
      'Custom furniture & execution',
    ],
  },
  {
    index: '02',
    title: 'Interior Consultancy',
    definition:
      'Direction on layout, aesthetics, and materials without full turnkey delivery.',
    editorialTitle: 'Interior direction',
    editorialDefinition:
      'A clear design language and considered path forward for clients who will manage the build with their own project team.',
    inclusions: [
      'Design concepts & CAD',
      'Mood boards & materials',
      'Site & vendor support',
      'Supervision (optional)',
    ],
  },
  {
    index: '03',
    title: 'Custom Furniture',
    definition: 'Pieces designed and made to match the interior.',
    editorialTitle: 'Bespoke furniture',
    editorialDefinition:
      'Individual pieces conceived as part of the architecture, so their proportion, material, and use feel entirely at home.',
    inclusions: [
      'Modular & loose furniture',
      'Custom carpentry',
      'Storage & utility',
      'Upholstery',
      'Finishing & installation',
    ],
  },
  {
    index: '04',
    title: 'Partial / Room-scale',
    definition: 'Engage for a single room, zone, or phase.',
    editorialTitle: 'Focused spaces',
    editorialDefinition:
      'A single room or defining zone receives the same depth of thought, material care, and attention as a complete interior.',
    inclusions: [
      'Kitchen / workspace / lobby focus',
      'Staged scope',
      'Same craft standard',
    ],
  },
] as const

export const processSteps = [
  {
    index: '01',
    title: 'Concept',
    gloss:
      'We listen to how you live and work, then shape a clear direction together.',
  },
  {
    index: '02',
    title: 'Design',
    gloss:
      'Plans, material boards, and visualizations make the project visible before build.',
  },
  {
    index: '03',
    title: 'Development',
    gloss:
      'Coordination and on-site execution hold quality, time, and decisions in view.',
  },
] as const

export const whyChoose = [
  {
    index: '01',
    title: 'Craft',
    gloss:
      'Finishes, joinery, and site follow-through hold to the standard you saw in the rooms above.',
  },
  {
    index: '02',
    title: 'Fit',
    gloss:
      'Plans follow how your household or team actually moves — not a repeated lookbook layout.',
  },
  {
    index: '03',
    title: 'Clarity',
    gloss:
      'Scope, decisions, and timelines stay visible so the path from concept to handover stays understandable.',
  },
] as const

/* ------------------------------------------------------------------ */
/* Homepage content (refined homepage)                                  */
/* ------------------------------------------------------------------ */


/**
 * Homepage photography is read (never copied or modified) from the portfolio
 * exports in /public/images/work, so alt text, sizes and srcsets stay in one
 * place. Missing slugs fall back to the category hero instead of breaking.
 */
export function homeImage(category: WorkCategorySlug, slug: string): WorkImage {
  const c = getWorkCategory(category)
  if (!c) throw new Error(`Unknown work category: ${category}`)
  const all = [...c.images, ...(c.showcase?.projects.flatMap((p) => p.images) ?? [])]
  return all.find((img) => img.slug === slug) ?? c.hero
}

export const homeHero = {
  /** Living room, The Elemental Residence (LCP image). */
  opening: homeImage('residential', 'elemental-residence-06'),
  /** Bedroom in the same residence, revealed on scroll. */
  continuation: homeImage('residential', 'elemental-residence-04'),
  facts: [
    { label: 'Residential', text: 'Homes, apartments and villas' },
    { label: 'Commercial', text: 'Offices, restaurants, bars and salons' },
    { label: 'Engagement', text: 'Turnkey, consultancy, complete or partial' },
    { label: 'Studio', text: 'Vashi, serving Mumbai and Navi Mumbai' },
  ],
} as const

/** Bedroom with a botanical mural and walnut panelling, The Amber Living. */
export const aboutImage = homeImage('residential', 'amber-living-08')

export const studioValues = [
  {
    title: 'Designed around you',
    text: 'Layouts are planned around your daily routine, your storage needs and how your family or team uses the space.',
  },
  {
    title: 'Materials chosen with intent',
    text: 'Finishes, textures and lighting are chosen for how they look, how they feel and how well they last over the years.',
  },
  {
    title: 'Detail carried to site',
    text: 'Woodwork, joints and custom pieces are drawn in detail and checked carefully while the work is built on site.',
  },
] as const

export const serviceModes = [
  {
    index: '01',
    title: 'Turnkey Design & Execution',
    text: 'One studio from start to finish. We design your space, then manage and build it, so the finished room matches the design.',
  },
  {
    index: '02',
    title: 'Interior Consultancy',
    text: 'For clients building with their own team. We provide layouts, design concepts and material guidance, and can support you on site when needed.',
  },
  {
    index: '03',
    title: 'Custom Furniture Design & Execution',
    text: 'Furniture and carpentry designed for your room and made to measure, so the size, finish and function suit the space.',
    href: workPath('bespoke-furniture'),
    linkLabel: 'See bespoke furniture',
  },
  {
    index: '04',
    title: 'Complete or Partial Projects',
    text: 'Work with us on a whole home or office, or on just one room or area, such as a kitchen, bedroom, workspace or reception. We can join at any stage of your project.',
  },
] as const

export type HomeProjectTile = {
  category: 'Residential' | 'Commercial'
  name: string
  image: WorkImage
  href: string
}

const tile = (
  category: HomeProjectTile['category'],
  slug: WorkCategorySlug,
  name: string,
  imageSlug: string,
): HomeProjectTile => ({ category, name, image: homeImage(slug, imageSlug), href: workPath(slug) })

/** Real portfolio projects; names match the project folders. No invented details. */
export const featuredWork = {
  residential: [
    tile('Residential', 'residential', 'The Amber Living', 'amber-living-01'),
    tile('Residential', 'residential', 'The Refined Abode', 'refined-abode-09'),
    tile('Residential', 'residential', 'The Timeless Residence', 'timeless-residence-04'),
    tile('Residential', 'residential', 'The Elemental Residence', 'elemental-residence-01'),
  ],
  commercialFeature: tile(
    'Commercial',
    'commercial',
    'The Golden Hour Restaurant and Bar',
    'golden-hour-restaurant-and-bar-02',
  ),
  commercial: [
    tile('Commercial', 'commercial', 'The Art of Pouring Resto-Bar', 'art-of-pouring-resto-bar-02'),
    tile('Commercial', 'commercial', 'Salon interior', 'site-2-04'),
  ],
} as const

export const homeProcess = [
  {
    index: '01',
    title: 'Concept',
    text: 'We understand your needs and lifestyle, and turn them into a personalised concept.',
    steps: ['Requirements & lifestyle brief', 'Space planning', 'Design direction'],
  },
  {
    index: '02',
    title: 'Design',
    text: '2D layouts, 3D visuals and material boards show you the space before work begins.',
    steps: ['2D layouts & CAD drawings', '3D visualisations', 'Material & finish boards'],
  },
  {
    index: '03',
    title: 'Development',
    text: 'We manage execution on site so the design is built as intended.',
    steps: ['Site coordination & supervision', 'Custom furniture & installation', 'Final finishing & handover'],
  },
] as const

export const homePrinciples = [
  {
    title: 'Personal, never templated',
    text: 'Every plan starts from your brief and your site, not from a repeated lookbook layout.',
  },
  {
    title: 'Material and detailing',
    text: 'Finishes, joinery and junctions are specified carefully, because they decide how a room feels up close.',
  },
  {
    title: 'Structured project management',
    text: 'Clear communication, realistic timelines and transparent budgeting keep decisions visible throughout.',
  },
] as const

/** Genuine Journal articles (slugs from src/data/blog). */
export const homeJournalSlugs = [
  '10-space-saving-2-bhk-interior-design-ideas',
  'luxury-villa-interior-design-ideas-for-elegant-living-in-navi-mumbai',
  'why-turnkey-interior-design-is-the-smart-choice-for-luxury-homes-in-navi-mumbai',
] as const

export const contactImage = homeImage('residential', 'refined-abode-07')
