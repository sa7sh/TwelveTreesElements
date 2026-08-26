import heroOpening from '../assets/photography/hero-opening.webp'
import signatureContinuation from '../assets/photography/signature-continuation.webp'
import residentialImage from '../assets/photography/residential.webp'
import commercialImage from '../assets/photography/commercial.webp'
import workSignature from '../assets/photography/work-signature.webp'
import workCommercial from '../assets/photography/work-commercial.webp'
import workResidential from '../assets/photography/work-residential.webp'

export const projectImages = {
  projectA: workSignature,
  projectAOpening: heroOpening,
  projectAContinuation: signatureContinuation,
  projectB: workCommercial,
  projectC: workResidential,
  residential: residentialImage,
  commercial: commercialImage,
} as const

export type HomepageProjectChapter = 'signature' | 'residential' | 'commercial'

export type ProjectMood = 'cinematic' | 'quiet' | 'architectural'

export type ProjectImageAsset = {
  src: string
  alt: string
}

type FeaturedProjectBase = {
  id: 'a' | 'b' | 'c'
  role: 'A' | 'B' | 'C'
  mood: ProjectMood
  title: string
  location: string
  category: 'Residential' | 'Commercial'
  meta: string
  image: string
  alt: string
}

type SignatureFeaturedProject = FeaturedProjectBase & {
  chapter: 'signature'
  homepageImages: {
    opening: ProjectImageAsset
    continuation: ProjectImageAsset
  }
}

type SupportingFeaturedProject = FeaturedProjectBase & {
  chapter: Exclude<HomepageProjectChapter, 'signature'>
}

export type FeaturedProject =
  | SignatureFeaturedProject
  | SupportingFeaturedProject

export const featuredProjects = [
  {
    id: 'a',
    role: 'A',
    chapter: 'signature',
    mood: 'cinematic',
    title: 'Sea-facing apartment',
    location: 'Palm Beach Road',
    category: 'Residential',
    meta: 'Palm Beach Road · Residential',
    image: projectImages.projectA,
    alt: 'Calm living room with cream seating, fluted wall sconces, and a vertical wood slat screen',
    homepageImages: {
      opening: {
        src: projectImages.projectAOpening,
        alt: 'Open-plan living and dining interior with sculptural wood pillars, emerald dining chairs, and warm bronze pendant lights',
      },
      continuation: {
        src: projectImages.projectAContinuation,
        alt: 'Dining nook with light wood lattice arch, frosted glass partition, and botanical wall panels',
      },
    },
  },
  {
    id: 'b',
    role: 'B',
    chapter: 'commercial',
    mood: 'architectural',
    title: 'Workspace, BKC',
    location: 'Bandra Kurla Complex',
    category: 'Commercial',
    meta: 'Bandra Kurla Complex · Commercial',
    image: projectImages.projectB,
    alt: 'Boutique commercial suite with terracotta reception desk, frosted glass partitions, and polished floors',
  },
  {
    id: 'c',
    role: 'C',
    chapter: 'residential',
    mood: 'quiet',
    title: 'Courtyard home',
    location: 'Navi Mumbai',
    category: 'Residential',
    meta: 'Navi Mumbai · Residential',
    image: projectImages.projectC,
    alt: 'Quiet residential bedroom with textured feature wall, wood paneling, and a city outlook beyond sheer curtains',
  },
] as const satisfies readonly FeaturedProject[]

/** Homepage chapter plates that differ from /work index crops. */
export const homepageChapterImages = {
  residential: {
    src: projectImages.residential,
    alt: 'Residential bedroom with navy ribbed headboard, fluted wall paneling, and a floating desk under warm accent light',
  },
  commercial: {
    src: projectImages.commercial,
    alt: 'Commercial reception with a curved green sofa, terracotta desk, hanging planters, and polished white floors',
  },
} as const
