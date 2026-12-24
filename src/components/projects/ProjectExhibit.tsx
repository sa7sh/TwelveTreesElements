import { projectSrcSet, type FeaturedProject } from '../../data/projects'
import { TiltMedia } from '../common/TiltMedia'

const plateClass: Record<string, string> = {
  A: 'aspect-[4/5] w-full md:aspect-[3/2] lg:aspect-auto lg:w-[85%] lg:min-h-[75vh]',
  B: 'aspect-[4/5] w-full lg:ml-auto lg:aspect-auto lg:w-[75%] lg:min-h-[60vh]',
  C: 'aspect-[4/5] w-full lg:aspect-auto lg:w-[80%] lg:min-h-[65vh]',
}

const exhibitGap: Record<string, string> = {
  a: 'md:col-span-2',
  b: 'mt-s8 md:mt-0 lg:mt-s10',
  c: 'mt-s8 md:mt-0 lg:mt-s9',
}

type Props = {
  project: FeaturedProject
  priority?: boolean
  headingLevel?: 'h2' | 'h3'
}

export function ProjectExhibit({
  project,
  priority = false,
  headingLevel = 'h3',
}: Props) {
  const Heading = headingLevel

  return (
    <article data-reveal-item className={exhibitGap[project.id]}>
      <TiltMedia className={`overflow-hidden ${plateClass[project.role]}`}>
        <img
          src={project.image}
          srcSet={projectSrcSet[project.id]}
          sizes="(min-width: 1440px) 1120px, (min-width: 1024px) 80vw, 100vw"
          alt={project.alt}
          width={project.width}
          height={project.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className="img-cover"
        />
      </TiltMedia>
      <div className="mt-s4">
        <Heading className="font-sans text-title font-semibold text-ink">
          {project.title}
        </Heading>
        <p className="mt-s2 font-sans text-caption text-ink-subtle">
          {project.meta}
        </p>
      </div>
    </article>
  )
}
