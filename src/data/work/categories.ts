import type { WorkCategoryContent } from './types'

/**
 * Copy for the three Work pages. Facts (services, process, materials, areas
 * served) come from the studio's existing website and Journal; nothing here
 * names clients, addresses, budgets, dates or outcomes.
 *
 * Images: drop files into the category folder, run
 * `python -I scripts/optimize-work-images.py`, then add alt text below.
 * Reorder the gallery by changing `previewImages` / folder filenames.
 */

const residential: WorkCategoryContent = {
  slug: 'residential',
  title: 'Residential',
  eyebrow: 'Residential',
  headline: 'Residential interior design shaped around the way you live',
  intro:
    'Luxury apartments, penthouses and villas across Mumbai and Navi Mumbai, designed as complete homes or one room at a time, including the kitchen.',
  summary: [
    'A home should feel unmistakably yours. We begin with how you live, what you collect and what you need from each room, and carry that brief from the first concept through to the finished, furnished space.',
  ],
  approach: {
    heading: 'A personal brief, followed through to the last detail',
    paragraphs: [
      'Every residential project starts with a conversation about your needs, your routines and your aspirations for the home. That becomes a personalised concept: a clear idea of how the spaces should flow, feel and work together.',
      'We then develop detailed 2D and 3D layouts, material boards and visualisations, so you can see the rooms before anything is built and make decisions with confidence.',
      'On site, our team manages execution through to handover, so the finished home reflects the concepts, materials and layouts you approved, with clear communication, realistic timelines and transparent budgeting along the way.',
    ],
    quote: 'True luxury lies in customisation.',
  },
  considerations: {
    heading: 'What shapes a well-designed home',
    intro:
      'Good residential design is rarely about a single statement. It comes from many considered decisions working together.',
    points: [
      {
        title: 'Space planning',
        text: 'Layouts planned around how the household moves through the day, with room for gathering, privacy and quiet work. Storage is drawn into the architecture rather than added afterwards.',
      },
      {
        title: 'Materials and finishes',
        text: 'Natural stone, wood veneers, textured wall panels and quality fabrics, chosen for how they look, how they feel to the touch and how they wear over years of daily life.',
      },
      {
        title: 'Layered lighting',
        text: 'Ambient cove lighting, statement fixtures and lit niches combined so each room works for everyday living as well as for evenings and occasions.',
      },
      {
        title: 'Joinery that belongs',
        text: 'Wardrobes, study desks and storage designed with the room, so proportions, finishes and details stay consistent from wall to wall.',
      },
      {
        title: 'Modular kitchens',
        text: 'We plan the kitchen around the sink, hob and fridge first, then storage. The portfolio above shows two approaches: an L-shaped kitchen in grey lacquer, and a narrow kitchen in white and sage with cabinets along both sides.',
      },
      {
        title: 'Pooja, crockery and entrance units',
        text: 'Pooja niches, crockery cabinets and shoe storage are part of the plan from the start, with their own lighting and finishes, so they never look like additions.',
      },
    ],
  },
  scope: {
    heading: 'How we can help',
    items: [
      'Turnkey design and execution, from concept to completion',
      'Space planning and 3D design',
      'Material, finish and lighting selection',
      'Civil, electrical and plumbing coordination',
      'Custom furniture and joinery',
      'Interior consultancy for homeowners managing their own build',
      'Modular kitchen design, as part of a home or on its own',
      'Single-room or partial renovations',
    ],
  },
  gallery: {
    heading: 'Selected homes',
    intro:
      'Living rooms, bedrooms, kitchens and entrances from four residences. Open the gallery to move through every room.',
  },
  heroImage: 'elemental-residence-06',
  previewImages: ['elemental-residence-04', 'refined-abode-09', 'amber-living-01'],
  projects: {
    'THE  ELEMENTAL RESIDENCE': 'The Elemental Residence',
    'THE AMBER LIVING': 'The Amber Living',
    'THE REFINED ABODE': 'The Refined Abode',
    'THE TIMELESS RESIDENCE': 'The Timeless Residence',
  },
  showcase: {
    label: 'The residences',
    heading: 'Explore each home in full',
    intro:
      'Four residences, each presented as its own collection. Open a home to move through every photograph from that project, room by room.',
    // Covers avoid images already used by the hero and Selected Homes preview.
    covers: {
      'THE  ELEMENTAL RESIDENCE': 'elemental-residence-05',
      'THE AMBER LIVING': 'amber-living-07',
      'THE REFINED ABODE': 'refined-abode-10',
      'THE TIMELESS RESIDENCE': 'timeless-residence-01',
    },
  },
  alts: {
    'elemental-residence-01':
      'Bedroom with a blue upholstered headboard, leaf-print bedding and a wall-mounted study desk below lit shelving',
    'elemental-residence-02':
      'TV wall in grey veined stone with a walnut door panel, floating white console and lit display niches',
    'elemental-residence-03':
      'Bedroom with a channel-tufted beige wall panel, warm cove lighting and arched white wardrobe doors',
    'elemental-residence-04':
      'Bedroom with walnut wall panelling, stone-finish inlays, perimeter cove lighting and a cushioned headboard',
    'elemental-residence-05':
      'Dining area with a white stone table on a sculpted base before a backlit arched pooja niche',
    'elemental-residence-06':
      'Living room with a veined stone TV wall, walnut panelling, textured white tiles and blue velvet lounge chairs',
    'elemental-residence-07':
      'Apartment entrance with white panelled walls, walnut framing, a metal mandala wall feature and a shoe cabinet',
    'elemental-residence-08':
      'Bedroom TV wall with a floating console beside a backlit arched mirror',
    'elemental-residence-09':
      'Living room with blue velvet chairs, a grey sofa, walnut panelling and tall windows with sheer curtains',
    'amber-living-01':
      'Living room with a blush fluted TV wall, a walnut-framed media console and a lit glass display cabinet',
    'amber-living-02':
      'Bedroom with cane-panel wardrobe doors, an upholstered headboard and soft cove lighting',
    'amber-living-03':
      'Entrance wall in white panelled cladding above a low cabinet with arched cane doors',
    'amber-living-04':
      'Crockery wall with arched glazed cabinets in white and blush beside a pink panelled door',
    'amber-living-05':
      'Backlit pooja unit with a carved jaali panel, bell motifs and drawers below',
    'amber-living-06':
      'Bedroom with a wall-hung dressing table, floating TV console and textured wall panelling',
    'amber-living-07':
      'Living room with a beige three-seater sofa, white panelled wall, wall sconces and walnut niches',
    'amber-living-08':
      'Bedroom with a misty forest mural behind the bed and a timber headboard',
    'refined-abode-01':
      'L-shaped kitchen in grey lacquer with glass-fronted wall cabinets and a marble-look backsplash',
    'refined-abode-02':
      'Kitchen hob wall with grey cabinets, glass-fronted uppers and under-cabinet lighting on a veined backsplash',
    'refined-abode-03':
      'Floor-to-ceiling wardrobe with arched beige shutters and slim black handles',
    'refined-abode-04':
      'Bedroom with mirrored and fluted wall panels behind a tufted headboard',
    'refined-abode-05':
      'Study corner with an arched cabinet, timber desk and floating shelves against a dark arched wall',
    'refined-abode-06':
      "Child's bedroom with a navy tufted headboard, typographic wall art and a fluted wardrobe",
    'refined-abode-07':
      'Dining area with patterned upholstered chairs, a white table, pendant light and display wall',
    'refined-abode-08':
      'Crockery unit with ornamental grille shutters, a lit display niche and fluted grey base cabinets',
    'refined-abode-09':
      'Living room with a layered ring chandelier, teal lounge seating, an arched lit panel and TV unit',
    'refined-abode-10':
      'TV wall with a fluted grey sideboard, framed mirror panels and a sculpted arch detail',
    'refined-abode-11':
      'Entrance with timber shoe cabinets, an arched sage door and lit display niches',
    'timeless-residence-01':
      'Entrance foyer with a brass oil lamp, a textured relief wall and a view through to the living room',
    'timeless-residence-02':
      'Narrow kitchen with white cabinets, sage glass wall units and a green tile backsplash',
    'timeless-residence-03':
      'Kitchen with a tall glass-fronted unit, white base cabinets and a dark granite frame',
    'timeless-residence-04':
      'Bedroom with a geometric padded wall behind the bed and a glowing bedside lamp',
    'timeless-residence-05':
      'Bedroom with a sliding wardrobe in timber and grey panels and a built-in study desk',
    'timeless-residence-06':
      'Bedroom with white fluted wall panels, linear ceiling lights and an upholstered bed',
    'timeless-residence-07':
      'Bedroom with a blush and grey sliding wardrobe and a wall-mounted TV',
    'timeless-residence-08':
      'Study corner with a wall-hung desk, floating shelves and a black slatted shelf frame',
  },
  linkLabel: 'Residential interiors',
  teaser: 'Apartments, penthouses and villas, with modular kitchens and storage designed to fit.',
  cta: {
    heading: 'Planning a new home or renovation?',
    text: 'Tell us about your home, whether it is a complete apartment or villa, or a single room you want to get right.',
  },
  seo: {
    title: 'Home Interiors & Modular Kitchen Design in Navi Mumbai',
    description:
      'See four homes by Twelve Trees Elements, with living rooms, bedrooms and modular kitchens. Residential interior design in Navi Mumbai and Mumbai.',
    ogAlt: 'Living room with a veined stone TV wall, walnut panelling and blue velvet lounge chairs',
    serviceType: 'Residential interior design',
  },
  related: ['commercial', 'bespoke-furniture'],
  journal: [
    'luxury-apartment-interior-design-ideas-for-modern-living-in-navi-mumbai',
    'luxury-villa-interior-design-ideas-for-elegant-living-in-navi-mumbai',
    '10-space-saving-2-bhk-interior-design-ideas',
  ],
}

const commercial: WorkCategoryContent = {
  slug: 'commercial',
  title: 'Commercial',
  eyebrow: 'Commercial',
  headline: 'Commercial interior design planned for the people who use it',
  intro:
    'Offices, corporate interiors and hospitality spaces in Mumbai and Navi Mumbai, designed to work hard every day and leave a lasting impression.',
  summary: [
    'A commercial interior has two audiences: the team that works in it and the guests or clients who visit. We design for both, balancing efficient planning with an atmosphere that reflects the brand.',
  ],
  approach: {
    heading: 'Function first, then atmosphere',
    paragraphs: [
      'We start by understanding how the space has to operate: who arrives where, how staff move, what needs to be seen and what should stay out of view. That operational picture drives the layout before any finish is chosen.',
      'From there we build the design language with detailed 2D and 3D layouts, material boards and visualisations, so decisions about seating, counters, lighting and circulation are made together rather than in isolation.',
      'Commercial projects run against real opening dates and budgets. Our project management keeps communication clear, timelines realistic and budgets transparent, with civil, electrical, plumbing, lighting, flooring and ceiling work coordinated as one programme.',
    ],
  },
  considerations: {
    heading: 'Designing for daily use',
    points: [
      {
        title: 'Planning and circulation',
        text: 'Clear routes for guests and staff, sensible zoning between front-of-house and service areas, and seating or workstations arranged for the way the space is actually used.',
      },
      {
        title: 'A consistent identity',
        text: 'Counters, seating, lighting and surfaces composed as one language, so the space reads as a single, recognisable brand from the entrance to the last table.',
      },
      {
        title: 'Materials that endure',
        text: 'Finishes and upholstery selected for heavy, everyday use as much as for appearance, so the interior still looks considered long after opening.',
      },
      {
        title: 'Light for every hour',
        text: 'Task lighting where work happens and warmer, layered light where guests linger, planned so the mood can shift from day to evening.',
      },
    ],
  },
  scope: {
    heading: 'Spaces we design',
    items: [
      'Offices and corporate interiors',
      'Restaurants, bars and hospitality spaces',
      'Salons and client-facing studios',
      'Receptions, lobbies and focused workspace zones',
      'Turnkey design and execution, or design consultancy',
    ],
  },
  gallery: {
    heading: 'Selected commercial work',
    intro:
      'Restaurant, bar and salon interiors. Open the gallery to see each space in full.',
  },
  heroImage: 'golden-hour-restaurant-and-bar-02',
  previewImages: [
    'art-of-pouring-resto-bar-01',
    'salon-interior-04',
    'golden-hour-restaurant-and-bar-03',
  ],
  projects: {
    'THE  GOLDEN HOUR RESTAURANT AND BAR': 'The Golden Hour Restaurant and Bar',
    'THE ART OF POURING RESTO-BAR': 'The Art of Pouring Resto-Bar',
    'SITE 2': 'Salon interior',
  },
  alts: {
    'salon-interior-01':
      'Salon styling area with blush chairs, round mirrors, timber slats and track lighting',
    'salon-interior-02':
      'Salon interior with an arched blush seating pod, a navy upholstered planter seat and ring ceiling lights',
    'salon-interior-03':
      'Salon entrance with a curved navy wall, white marble floor and a glazed display window',
    'salon-interior-04':
      'Salon reception with a curved navy fluted wall, a white and brass desk and ring pendant lights',
    'golden-hour-restaurant-and-bar-01':
      'Rooftop restaurant and bar overlooking the sea, with a curved bar counter and a sculptural gold installation',
    'golden-hour-restaurant-and-bar-02':
      'Rooftop seating at dusk beside a monumental pharaoh sculpture, with rattan chairs and round tables',
    'golden-hour-restaurant-and-bar-03':
      'Aerial view of a rooftop dining terrace with a patterned floor, lounge seating and a long planter',
    'golden-hour-restaurant-and-bar-04':
      'Rooftop dining with rattan chairs, Egyptian-inspired murals and a view of the sea',
    'golden-hour-restaurant-and-bar-05':
      'Rooftop lounge corner with a marble-topped table, a pebble border and bamboo planting',
    'art-of-pouring-resto-bar-01':
      'Resto-bar with circular ceiling coves, navy banquettes, terrazzo tables and indoor plants',
    'art-of-pouring-resto-bar-02':
      'Resto-bar seating by the windows with navy velvet chairs, terrazzo tables and brass pendants',
    'art-of-pouring-resto-bar-03':
      'Resto-bar counter with white bar stools, a brass arch frame and navy banquette seating',
  },
  linkLabel: 'Commercial interiors',
  teaser: 'Offices, restaurants, bars and salons planned for daily use and lasting impressions.',
  cta: {
    heading: 'Planning an office, restaurant or studio?',
    text: 'Share your brief and timeline, and we will talk through how the space needs to work for your team and your guests.',
  },
  seo: {
    title: 'Commercial Interior Design, Navi Mumbai | Twelve Trees Elements',
    description:
      'Commercial interior designers in Navi Mumbai for offices, restaurants, bars and salons. See a rooftop restaurant, a resto-bar and a salon in our portfolio.',
    ogAlt: 'Rooftop restaurant seating at dusk beside a monumental pharaoh sculpture',
    serviceType: 'Commercial interior design',
  },
  related: ['residential', 'bespoke-furniture'],
  journal: [
    'how-to-choose-the-right-luxury-interior-designer-in-navi-mumbai',
    'why-turnkey-interior-design-is-the-smart-choice-for-luxury-homes-in-navi-mumbai',
  ],
}

const bespokeFurniture: WorkCategoryContent = {
  slug: 'bespoke-furniture',
  title: 'Bespoke Furniture',
  eyebrow: 'Bespoke Furniture',
  headline: 'Bespoke furniture, designed for the room it lives in',
  intro:
    'Custom furniture for homes and workplaces in Navi Mumbai and Mumbai, drawn to fit the room and finished to match your interior.',
  summary: [
    'Ready-made furniture is designed for any room. Ours is designed for one. Each piece is drawn in proportion to the space, the way it will be used and the materials around it, then made and installed by our team.',
  ],
  approach: {
    heading: 'Drawn as part of the architecture',
    paragraphs: [
      'We design furniture alongside the interior rather than after it. A console is sized to its wall, a storage unit to what it must hold, and a sofa to the room and the conversation it needs to support.',
      'Because the same studio designs the space and the furniture, the palette carries through: veneers, metals, stone-look surfaces and fabrics are chosen together, so each piece feels entirely at home.',
      'From drawings and finish samples to carpentry, upholstery, finishing and installation, the piece stays in our hands until it is in place.',
    ],
  },
  considerations: {
    heading: 'What we consider in every piece',
    points: [
      {
        title: 'Proportion and scale',
        text: 'Height, depth and visual weight set against the room, sightlines and neighbouring pieces, so nothing feels oversized or lost.',
      },
      {
        title: 'Material and finish',
        text: 'Wood veneers, metal accents, stone-look tops and upholstery fabrics combined for texture and contrast, and specified to suit how often the piece is used.',
      },
      {
        title: 'Function built in',
        text: 'Storage, display and utility worked into the design from the start, from concealed drawers to lit shelving, rather than added as an afterthought.',
      },
      {
        title: 'Made to last',
        text: 'Durable construction and careful finishing, so a piece made for your home keeps its shape, surface and character over time.',
      },
    ],
  },
  scope: {
    heading: 'What we make',
    items: [
      'Modular furniture and storage',
      'Loose furniture: sofas, tables, consoles and seating',
      'Custom carpentry and joinery',
      'Storage and utility designs',
      'Upholstery and soft furnishings',
      'Finishing and installation',
    ],
  },
  gallery: {
    heading: 'Selected pieces',
    intro:
      'Consoles, tables, seating and storage made for specific rooms. Open the gallery for full views and details.',
  },
  heroImage: 'bespoke-furniture-07',
  previewImages: ['bespoke-furniture-09', 'bespoke-furniture-02', 'bespoke-furniture-11'],
  alts: {
    'bespoke-furniture-01':
      'Upholstered chaise in a textured fabric beside a nested timber console against a curved plaster wall',
    'bespoke-furniture-02':
      'Dark oak storage unit with a curved metal shelving inset beside a dining area',
    'bespoke-furniture-03':
      'Pair of tall pedestal planters in a metallic finish with fluted detailing',
    'bespoke-furniture-04':
      'Console with a curved, shell-textured front on a sculpted metal base',
    'bespoke-furniture-05':
      'Round fluted side table in a bronze tone with a stone-look tray top',
    'bespoke-furniture-06':
      'Freestanding oak display unit with a circular metal ring shelf inset',
    'bespoke-furniture-07':
      'Curved upholstered sofa and armchairs arranged around round nesting coffee tables',
    'bespoke-furniture-08':
      'Close view of an angular stone-finish coffee table with a black textured base',
    'bespoke-furniture-09':
      'Faceted coffee table with a stone-finish top on a black textured base',
    'bespoke-furniture-10': 'Octagonal nesting side tables in a grey metallic finish',
    'bespoke-furniture-11':
      'Curved white ribbed bookshelf wall with a spotted lounge chair and ottoman',
  },
  linkLabel: 'Bespoke furniture',
  teaser: 'Consoles, tables, seating and storage made to measure for a specific room.',
  cta: {
    heading: 'Have a piece in mind?',
    text: 'Tell us about the room and what the piece needs to do. We will help shape the design, materials and finish.',
  },
  seo: {
    title: 'Custom Furniture Design, Navi Mumbai | Twelve Trees Elements',
    description:
      'Custom furniture drawn to fit your room and made to match it: sofas, consoles, tables, storage and carpentry for homes in Navi Mumbai and Mumbai.',
    ogAlt: 'Curved upholstered sofa and armchairs around round nesting coffee tables',
    serviceType: 'Custom furniture design',
  },
  related: ['residential', 'commercial'],
  journal: [
    'luxury-villa-interior-design-ideas-for-elegant-living-in-navi-mumbai',
    'luxury-interior-design-trends-shaping-mumbai-homes-in-2026',
  ],
}

export const workCategoryContent: readonly WorkCategoryContent[] = [
  residential,
  commercial,
  bespokeFurniture,
]
