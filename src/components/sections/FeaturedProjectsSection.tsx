import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { ProjectExhibit } from '../projects/ProjectExhibit'
import { SectionShell } from '../layout/SectionShell'
import { featuredProjects } from '../../data/projects'
import { useReveal } from '../../hooks/useReveal'

export function FeaturedProjectsSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'gallery' })

  return (
    <SectionShell
      id="featured-projects"
      ariaLabelledby="projects-heading"
      width="wide"
      className="pt-s10 pb-s10"
    >
      <div ref={ref}>
        <FolioLabel data-reveal-item>Selected work</FolioLabel>
        <h2 id="projects-heading" className="sr-only">
          Selected work
        </h2>
        <p
          data-reveal-item
          className="mt-s3 font-sans text-body-sm text-ink-muted"
        >
          Three rooms. One standard.
        </p>

        <div className="mt-s7">
          {featuredProjects.map((project, index) => (
            <ProjectExhibit
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>

        <div data-reveal-item className="mt-s7">
          <TextLink href="/work">View all work</TextLink>
        </div>
      </div>
    </SectionShell>
  )
}
