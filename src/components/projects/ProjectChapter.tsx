import type {
  FeaturedProject,
  ProjectImageAsset,
} from '../../data/projects'
import { motion } from '../../constants/motion'
import { useParallax } from '../../hooks/useParallax'
import { useReveal } from '../../hooks/useReveal'
import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { TextLink } from '../common/TextLink'

export type ProjectChapterLayout = 'cinematic' | 'residential' | 'commercial'

type ProjectChapterProps = {
  project: FeaturedProject
  image?: ProjectImageAsset
  layout: ProjectChapterLayout
  headingLevel?: 'h1' | 'h2' | 'h3'
  showCta?: boolean
  className?: string
  scrubImage?: boolean
  /** Break photo-size alternation: near full-bleed plate. */
  breakScale?: boolean
}

function ProjectMeta({
  project,
  Heading,
  captionClassName = '',
}: {
  project: FeaturedProject
  Heading: 'h1' | 'h2' | 'h3'
  captionClassName?: string
}) {
  return (
    <div className={captionClassName}>
      <FolioLabel>{project.category}</FolioLabel>
      <Heading className="mt-s2 font-display text-display-m font-medium leading-[1.12] tracking-[-0.015em] text-ink lg:text-display-l">
        {project.title}
      </Heading>
      <p className="mt-s2 font-sans text-body-sm text-ink-subtle">
        {project.location}
      </p>
    </div>
  )
}

function ProjectImage({
  project,
  image,
  plateClassName,
  imageClassName = '',
  scrub = true,
}: {
  project: FeaturedProject
  image?: ProjectImageAsset
  plateClassName: string
  imageClassName?: string
  scrub?: boolean
}) {
  const source = image ?? { src: project.image, alt: project.alt }

  if (scrub) {
    return (
      <ScrubRevealImage
        src={source.src}
        alt={source.alt}
        width={1600}
        height={2000}
        plateClassName={plateClassName}
        imgClassName={imageClassName}
      />
    )
  }

  return (
    <div className={`overflow-hidden ${plateClassName}`}>
      <img
        src={source.src}
        alt={source.alt}
        width={1600}
        height={2000}
        loading="lazy"
        decoding="async"
        className={`img-cover transition-transform duration-150 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 ${imageClassName}`}
      />
    </div>
  )
}

function ViewProjectCta({ showCta }: { showCta: boolean }) {
  if (!showCta) return null

  return (
    <div className="mt-s5">
      <TextLink href="/work">View project</TextLink>
    </div>
  )
}

function CinematicChapter({
  project,
  image,
  Heading,
  showCta,
  scrubImage,
}: {
  project: FeaturedProject
  image?: ProjectImageAsset
  Heading: 'h1' | 'h2' | 'h3'
  showCta: boolean
  scrubImage: boolean
}) {
  return (
    <>
      <div {...(!scrubImage ? { 'data-reveal-item': true } : {})}>
        <ProjectImage
          project={project}
          image={image}
          plateClassName="h-[min(72vh,40rem)] w-full lg:h-[85vh]"
          scrub={scrubImage}
        />
      </div>
      <div data-reveal-item className="mt-s6 max-w-[36rem] lg:mt-s7">
        <ProjectMeta project={project} Heading={Heading} />
        <ViewProjectCta showCta={showCta} />
      </div>
    </>
  )
}

function ResidentialChapter({
  project,
  image,
  Heading,
  showCta,
}: {
  project: FeaturedProject
  image?: ProjectImageAsset
  Heading: 'h1' | 'h2' | 'h3'
  showCta: boolean
}) {
  const textRef = useParallax<HTMLDivElement>({
    yPercent: motion.parallax.text,
  })

  return (
    <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s7">
      <div
        ref={textRef}
        data-reveal-item
        className="will-change-transform lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pb-s6"
      >
        <ProjectMeta project={project} Heading={Heading} />
        <ViewProjectCta showCta={showCta} />
      </div>
      <div className="mt-s7 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0">
        <ProjectImage
          project={project}
          image={image}
          plateClassName="aspect-[4/5] w-full lg:w-[92%]"
        />
      </div>
    </div>
  )
}

function CommercialChapter({
  project,
  image,
  Heading,
  showCta,
  breakScale = false,
}: {
  project: FeaturedProject
  image?: ProjectImageAsset
  Heading: 'h1' | 'h2' | 'h3'
  showCta: boolean
  breakScale?: boolean
}) {
  const textRef = useParallax<HTMLDivElement>({
    yPercent: motion.parallax.text,
  })

  if (breakScale) {
    return (
      <div>
        <div
          ref={textRef}
          data-reveal-item
          className="max-w-[28rem] will-change-transform"
        >
          <ProjectMeta project={project} Heading={Heading} />
          <ViewProjectCta showCta={showCta} />
        </div>
        <div className="relative right-1/2 left-1/2 mt-s8 -mr-[50vw] -ml-[50vw] w-screen">
          <ProjectImage
            project={project}
            image={image}
            plateClassName="aspect-[16/9] w-full min-h-[52vh] lg:min-h-[78vh]"
            imageClassName="object-[center_35%]"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-s6">
      <div
        ref={textRef}
        data-reveal-item
        className="will-change-transform lg:col-span-4 lg:col-start-1 lg:flex lg:flex-col lg:justify-end lg:pb-s4"
      >
        <ProjectMeta project={project} Heading={Heading} />
        <ViewProjectCta showCta={showCta} />
      </div>
      <div className="mt-s6 border-t border-line pt-s6 lg:col-span-8 lg:col-start-5 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-s7">
        <ProjectImage
          project={project}
          image={image}
          plateClassName="aspect-[16/10] w-full min-h-[42vh] lg:ml-auto lg:aspect-[3/2] lg:min-h-[58vh] lg:w-full"
          imageClassName="object-[center_35%]"
        />
      </div>
    </div>
  )
}

export function ProjectChapter({
  project,
  image,
  layout,
  headingLevel = 'h2',
  showCta = false,
  className = '',
  scrubImage = true,
  breakScale = false,
}: ProjectChapterProps) {
  const ref = useReveal<HTMLDivElement>({ preset: 'gallery' })
  const Heading = headingLevel

  return (
    <article className={className}>
      <div ref={ref}>
        {layout === 'cinematic' && (
          <CinematicChapter
            project={project}
            image={image}
            Heading={Heading}
            showCta={showCta}
            scrubImage={scrubImage}
          />
        )}
        {layout === 'residential' && (
          <ResidentialChapter
            project={project}
            image={image}
            Heading={Heading}
            showCta={showCta}
          />
        )}
        {layout === 'commercial' && (
          <CommercialChapter
            project={project}
            image={image}
            Heading={Heading}
            showCta={showCta}
            breakScale={breakScale}
          />
        )}
      </div>
    </article>
  )
}
