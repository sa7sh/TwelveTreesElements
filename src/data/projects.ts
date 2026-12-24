import heroOpening from '../assets/photography/hero-opening.webp'
import signatureContinuation from '../assets/photography/signature-continuation.webp'
import residentialImage from '../assets/photography/residential.webp'
import commercialImage from '../assets/photography/commercial.webp'
import workSignature from '../assets/photography/work-signature.webp'
import workCommercial from '../assets/photography/work-commercial.webp'
import workResidential from '../assets/photography/work-residential.webp'
import workSignatureSmall from '../assets/photography/work-signature-900.webp'
import workCommercialSmall from '../assets/photography/work-commercial-900.webp'
import workResidentialSmall from '../assets/photography/work-residential-900.webp'

/** Work page photographs: 900px wide for phones, 1800px for larger screens. */
export const projectSrcSet = {
  a: `${workSignatureSmall} 900w, ${workSignature} 1800w`,
  b: `${workCommercialSmall} 900w, ${workCommercial} 1800w`,
  c: `${workResidentialSmall} 900w, ${workResidential} 1800w`,
} as const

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
  category: 'Residential' | 'Commercial'
  meta: string
  image: string
  /** Intrinsic size of the photograph. */
  width: number
  height: number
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

/**
 * Titles describe what each photograph shows. The projects' real names and locations have
 * not been supplied; add them here (`title`, `meta`) once the studio confirms them.
 */
export const featuredProjects = [
  {
    id: 'a',
    role: 'A',
    chapter: 'signature',
    mood: 'cinematic',
    title: 'Living room in cream and oak',
    category: 'Residential',
    meta: 'Residential · Fluted wall panelling, wall lights and an oak slatted screen',
    image: projectImages.projectA,
    width: 1800,
    height: 1013,
    alt: 'Living room with cream seating, white fluted wall panelling, brass wall lights and an oak slatted screen',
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
    title: 'Office with a terracotta reception',
    category: 'Commercial',
    meta: 'Commercial · Curved reception desk, textured glass partition and hanging planters',
    image: projectImages.projectB,
    width: 1800,
    height: 1350,
    alt: 'Office reception with a curved terracotta desk, textured glass partition, green sofa and hanging planters',
  },
  {
    id: 'c',
    role: 'C',
    chapter: 'residential',
    mood: 'quiet',
    title: 'Bedroom with a city view',
    category: 'Residential',
    meta: 'Residential · Textured wall, timber panelling and full-width windows',
    image: projectImages.projectC,
    width: 1800,
    height: 1013,
    alt: 'Bedroom with a textured wall, brass wall art, timber panelling and a city view through sheer curtains',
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
