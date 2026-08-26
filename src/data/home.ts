import materialsImage from '../assets/photography/materials.webp'
import craftImage from '../assets/photography/craft.webp'
import { projectImages } from './projects'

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
