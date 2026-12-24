import type { WorkCategorySlug } from './types'

/**
 * How each project is presented on its Work page. Keyed by project id
 * (the image slug prefix), so a project can only ever show its own folder's
 * photographs. Descriptions name only what is visible in those photographs.
 */

export type ProjectStory = {
  id: string
  title: string
  shortTitle: string
  line: string
  /** Section colours, taken from the project's own finishes. */
  ground: string
  text: string
  muted: string
  /** Photograph shown for this project at the top of the page. */
  cover: { slug: string; position: string }
  /** Every photograph in viewing order, with the room it shows. */
  rooms: readonly (readonly [slug: string, room: string])[]
}

const residential: readonly ProjectStory[] = [
  {
    id: 'elemental-residence',
    title: 'The Elemental Residence',
    shortTitle: 'Elemental',
    line: 'Veined grey stone, walnut and cobalt velvet, with light tucked behind the edges.',
    ground: '#25282d',
    text: '#f3efe8',
    muted: '#b9bcc2',
    cover: { slug: 'elemental-residence-04', position: '50% 50%' },
    rooms: [
      ['elemental-residence-06', 'Living room'],
      ['elemental-residence-05', 'Dining and pooja'],
      ['elemental-residence-07', 'Entrance'],
      ['elemental-residence-09', 'Living room'],
      ['elemental-residence-02', 'TV wall'],
      ['elemental-residence-04', 'Bedroom in walnut'],
      ['elemental-residence-01', 'Bedroom in blue'],
      ['elemental-residence-03', 'Bedroom in cream'],
      ['elemental-residence-08', 'Arched mirror'],
    ],
  },
  {
    id: 'amber-living',
    title: 'The Amber Living',
    shortTitle: 'Amber',
    line: 'Blush panelling and arched cabinet doors, warmed by timber and low wall lights.',
    ground: '#d3c5b5',
    text: '#2a211a',
    muted: '#574838',
    cover: { slug: 'amber-living-01', position: '80% 50%' },
    rooms: [
      ['amber-living-01', 'Living room'],
      ['amber-living-05', 'Pooja unit'],
      ['amber-living-04', 'Crockery wall'],
      ['amber-living-07', 'Sitting area'],
      ['amber-living-08', 'Bedroom with forest mural'],
      ['amber-living-03', 'Entrance wall'],
      ['amber-living-06', 'Dressing table and TV wall'],
      ['amber-living-02', 'Bedroom'],
    ],
  },
  {
    id: 'refined-abode',
    title: 'The Refined Abode',
    shortTitle: 'Refined',
    line: 'Smoked lacquer, sage and teal, with one capsule curve carried from the front door to the living room.',
    ground: '#2c3a37',
    text: '#f1efe6',
    muted: '#b8c4bd',
    cover: { slug: 'refined-abode-09', position: '50% 72%' },
    rooms: [
      ['refined-abode-11', 'Entrance'],
      ['refined-abode-09', 'Living room'],
      ['refined-abode-10', 'TV wall'],
      ['refined-abode-07', 'Dining'],
      ['refined-abode-08', 'Crockery unit'],
      ['refined-abode-01', 'L-shaped kitchen'],
      ['refined-abode-02', 'Kitchen hob wall'],
      ['refined-abode-04', 'Bedroom'],
      ['refined-abode-03', 'Arched wardrobe'],
      ['refined-abode-06', 'Child’s bedroom'],
      ['refined-abode-05', 'Study corner'],
    ],
  },
  {
    id: 'timeless-residence',
    title: 'The Timeless Residence',
    shortTitle: 'Timeless',
    line: 'Ivory padded walls, sage glass and soft mauve, with a brass lamp to greet you.',
    ground: '#cdd5c8',
    text: '#1f2620',
    muted: '#4a564b',
    cover: { slug: 'timeless-residence-04', position: '50% 55%' },
    rooms: [
      ['timeless-residence-01', 'Entrance foyer'],
      ['timeless-residence-02', 'White and sage kitchen'],
      ['timeless-residence-03', 'Kitchen storage'],
      ['timeless-residence-05', 'Bedroom in timber'],
      ['timeless-residence-06', 'Bedroom in mauve'],
      ['timeless-residence-07', 'Sliding wardrobe'],
      ['timeless-residence-04', 'Bedroom with padded wall'],
      ['timeless-residence-08', 'Study corner'],
    ],
  },
]

const commercial: readonly ProjectStory[] = [
  {
    id: 'golden-hour-restaurant-and-bar',
    title: 'The Golden Hour Restaurant and Bar',
    shortTitle: 'Golden Hour',
    line: 'Rooftop dining by the sea, with gilded sculpture, a green marble bar and patterned tile underfoot.',
    ground: '#252b38',
    text: '#f3efe8',
    muted: '#bbc0ca',
    cover: { slug: 'golden-hour-restaurant-and-bar-02', position: '45% 50%' },
    rooms: [
      ['golden-hour-restaurant-and-bar-01', 'Bar terrace'],
      ['golden-hour-restaurant-and-bar-02', 'Evening seating'],
      ['golden-hour-restaurant-and-bar-03', 'Terrace from above'],
      ['golden-hour-restaurant-and-bar-05', 'Bamboo court'],
      ['golden-hour-restaurant-and-bar-04', 'Mural wall'],
    ],
  },
  {
    id: 'art-of-pouring-resto-bar',
    title: 'The Art of Pouring Resto-Bar',
    shortTitle: 'Art of Pouring',
    line: 'Blue velvet, terrazzo tables and slim brass lines beneath circular ceiling coves.',
    ground: '#cbd2d6',
    text: '#1d2429',
    muted: '#48535a',
    cover: { slug: 'art-of-pouring-resto-bar-02', position: '30% 50%' },
    rooms: [
      ['art-of-pouring-resto-bar-01', 'Dining floor'],
      ['art-of-pouring-resto-bar-02', 'Window seating'],
      ['art-of-pouring-resto-bar-03', 'Bar counter'],
    ],
  },
  {
    // The folder is named "SITE 2"; no project name has been supplied.
    id: 'salon-interior',
    title: 'Salon Interior',
    shortTitle: 'Salon',
    line: 'A fluted navy reception opening onto blush chairs, round mirrors and slatted timber.',
    ground: '#3d3136',
    text: '#f5eeec',
    muted: '#cdbfc2',
    cover: { slug: 'salon-interior-04', position: '50% 50%' },
    rooms: [
      ['salon-interior-04', 'Reception'],
      ['salon-interior-02', 'Waiting area'],
      ['salon-interior-03', 'Entrance'],
      ['salon-interior-01', 'Styling stations'],
    ],
  },
]

/** Categories listed here show their projects separately, in this order. */
export const projectStories: Partial<Record<WorkCategorySlug, readonly ProjectStory[]>> = {
  residential,
  commercial,
}
