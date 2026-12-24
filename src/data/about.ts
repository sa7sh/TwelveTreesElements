import { homeImage } from './home'
import type { WorkImage } from './work'

export const ABOUT_PATH = '/about'

/** Based on the About section of twelvetreeselements.com. State only what the studio can show. */
export const aboutPage = {
  /** Living room, The Refined Abode: the photograph used on the published site. */
  image: homeImage('residential', 'refined-abode-09'),
  eyebrow: 'Welcome to twelve trees elements',
  heading: 'Interior Design Studio in Vashi, Navi Mumbai',
  points: [
    {
      title: 'Luxury Interiors for Homes & Workplaces',
      text: 'We are interior designers based in Vashi, working on apartments, villas, offices, restaurants and salons. Each design balances how a space looks with how it is used every day.',
    },
    {
      title: 'Bespoke Design Solutions',
      text: 'Layouts, materials, lighting and custom furniture are planned together around your routine, your storage needs and your taste, not taken from a standard package.',
    },
    {
      title: 'Serving Navi Mumbai & Mumbai',
      text: 'Our studio is in APMC Market 2, Sector 19. From here we work across Navi Mumbai, including Vashi and Kharghar, and in Mumbai.',
    },
    {
      title: 'Transparent Project Management',
      text: 'Clear communication, realistic timelines and transparent budgeting, so you know what is being decided, when and at what cost.',
    },
  ],
  cta: 'Read more',
} as const

/** The founder's own words and photograph, as supplied by the studio. */
export const aboutFounder = {
  image: {
    name: 'founder',
    alt: 'The founder of Twelve Trees Elements smiling in a garden lined with tall trees',
  },
  label: 'A note from the founder',
  lead: 'Every space has a purpose, and our vision is to bring that purpose to life through thoughtful design and meaningful details. At Twelve Trees Elements, we believe great interiors go beyond aesthetics, they are about creating environments that inspire, connect and enhance the way people experience a space.',
  text: 'From the initial concept to the final detail, our focus remains on intelligent planning, quality craftsmanship and precise execution. We strive to create spaces that are distinctive, functional and timeless.',
} as const

export type ServiceIconName = 'house' | 'clipboard' | 'tools' | 'tasks' | 'building'

type ServiceCard = {
  icon: ServiceIconName
  title: string
  text: string
  /** Photograph in /images/about, shown on hover, or always when `filled`. */
  background: string
  filled?: boolean
}

const serviceCards: readonly ServiceCard[] = [
  {
    icon: 'house',
    title: 'Turnkey Design & Execution',
    text: 'One team takes your interior from concept to completion, so you do not have to manage separate contractors. Includes space planning and 3D designs, materials and finishes, civil, electrical and plumbing work, lighting, flooring and ceilings, and custom furniture.',
    background: 'service-residential-design',
  },
  {
    icon: 'clipboard',
    title: 'Interior Consultancy Services',
    text: 'Design guidance for clients who will use their own contractor. Includes design concepts and CAD drawings, mood boards and materials, and support with your site and vendors. Supervision is optional.',
    background: 'service-restaurant-design',
    filled: true,
  },
  {
    icon: 'tools',
    title: 'Custom Furniture Design & Execution',
    text: 'Furniture drawn to fit your room and made to match its finishes. Includes modular and loose furniture, custom carpentry, storage and utility units, upholstery and soft furnishings, finishing and installation.',
    background: 'service-commercial-design',
  },
  {
    icon: 'tasks',
    title: 'Complete or Partial Projects',
    text: 'Design a whole home or office, or just one part of it: a modular kitchen, a bedroom, a workspace or a lobby. You can bring us in at any stage, including midway through a renovation.',
    background: 'service-corporate-design',
  },
  {
    icon: 'building',
    title: 'Residential & Commercial Interiors',
    text: 'Luxury home interiors for apartments and villas, and commercial interiors for offices, restaurants, bars and salons. Homes are planned around the household, workplaces around staff and guests.',
    background: 'service-restaurant-design',
  },
]

export const aboutServices = {
  heading: 'Our Services',
  text: 'Interior design services in Navi Mumbai and Mumbai, from complete turnkey projects to a single room. Choose how much you want us to handle, from advice and drawings to full execution.',
  items: serviceCards,
} as const

function photo(
  slug: string,
  category: 'residential' | 'commercial',
  width: number,
  height: number,
  alt: string,
): WorkImage {
  return { slug, category, base: '/images/about', widths: [200, 480, width], width, height, alt }
}

/** The published site's "Latest Projects" photographs, in its order. */
const portfolioImages: readonly WorkImage[] = [
  photo('living-room-grey-sofa-coral-chair', 'residential', 828, 827, 'Living room with a grey sofa, a coral armchair and white panelled walls'),
  photo('open-living-room-neutral-sofas', 'residential', 828, 610, 'Open living room with long neutral sofas, sheer curtains and a marble floor'),
  photo('entrance-wall-round-mirror', 'residential', 828, 615, 'Entrance wall in grey panelling with a round mirror, console table and curved wall lights'),
  photo('grey-kitchen-black-stone-island', 'residential', 825, 604, 'Kitchen with grey cabinets, a black stone island and timber bar stools'),
  photo('grey-kitchen-open-shelving', 'residential', 817, 590, 'Kitchen with tall grey cabinets, open shelving and a black stone counter'),
  photo('black-stone-breakfast-counter', 'residential', 828, 602, 'Breakfast counter in black stone with green upholstered stools'),
  photo('living-room-stone-columns', 'residential', 826, 602, 'Living room with stone-clad columns, neutral sofas and sheer curtains'),
  photo('tv-wall-timber-stone', 'residential', 828, 598, 'TV wall in timber and stone facing a pale seating area'),
  photo('living-room-pink-armchairs', 'residential', 816, 1024, 'Living room with a grey sofa, pink armchairs and a marble coffee table'),
  photo('grey-tufted-sofa-bay-window', 'residential', 833, 1024, 'Grey tufted sofa beside a marble coffee table and a bay window'),
  photo('pink-armchair-marble-table', 'residential', 850, 1024, 'Pink armchair and marble coffee table in front of sheer curtains'),
  photo('cream-living-dining-room', 'residential', 1024, 576, 'Living and dining room in cream with a curved light feature on the wall'),
  photo('cream-living-room-curved-lighting', 'residential', 1024, 576, 'Cream living room with a round coffee table and curved wall lighting'),
  photo('landscaped-garden-aerial', 'residential', 1024, 624, 'Aerial view of a landscaped garden with paths, palms and a play area'),
  photo('three-storey-house-timber-cladding', 'residential', 828, 815, 'Three-storey house with timber cladding, balconies and palm trees'),
  photo('study-corner-dark-arch', 'residential', 768, 1024, 'Study corner with a dark arch, floating shelves and a timber desk'),
  photo('living-room-grey-media-console', 'residential', 768, 1024, 'Living room with a long grey media console and ring pendant lights'),
  photo('white-arched-wardrobe', 'residential', 1024, 768, 'White wardrobe with arched panels beside a dark timber door'),
  photo('dining-area-marble-table-pooja-shelf', 'residential', 768, 1024, 'Dining area with a marble table, tan chairs and a lit pooja shelf'),
  photo('open-plan-office-timber-panelling', 'commercial', 700, 466, 'Open-plan office with timber panelling and a slatted ceiling'),
  photo('meeting-room-timber-wall', 'commercial', 1024, 682, 'Meeting room with a long table, white chairs and a timber feature wall'),
]

export const aboutPortfolio = {
  heading: 'Latest Projects',
  text: 'Living rooms, kitchens, bedrooms, entrances and offices from our residential and commercial interior design work.',
  images: portfolioImages,
} as const

export const aboutProcess = {
  heading: 'How We work',
  text: 'Every interior moves through three stages, and you see the design before work begins on site.',
  steps: [
    {
      title: 'Concept',
      text: 'We learn how you live or work and what each room has to do, then shape a personalised concept.',
    },
    {
      title: 'Design',
      text: 'Detailed 2D and 3D layouts, material boards and visualisations show you the space before it is built.',
    },
    {
      title: 'Development',
      text: 'We manage the project and the work on site, through to finishing and handover.',
    },
  ],
} as const

export const aboutJournal = {
  heading: 'The Twelve Trees Journal',
  text: 'Practical advice on planning, materials and working with an interior designer in Navi Mumbai.',
  category: 'Interior Designing',
} as const
