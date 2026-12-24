import { FolioLabel } from '../components/common/FolioLabel'
import { TextLink } from '../components/common/TextLink'
import { ProjectExhibit } from '../components/projects/ProjectExhibit'
import { SectionShell } from '../components/layout/SectionShell'
import { featuredProjects } from '../data/projects'
import { WorkCategoryNav } from '../components/work/WorkCategoryNav'
import { useReveal } from '../hooks/useReveal'

export function WorkPage() {
  const introRef = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const galleryRef = useReveal<HTMLDivElement>({ preset: 'gallery' })

  return (
    <main id="main">
      <SectionShell
        width="wide"
        className="pt-s8 md:pt-s9 lg:pt-s10 pb-nav-safe md:pb-s10"
        ariaLabelledby="work-heading"
      >
        <div ref={introRef}>
          <FolioLabel data-reveal-item>Work</FolioLabel>
          <h1
            id="work-heading"
            data-reveal-item
            className="mt-s3 font-display text-display-m font-medium text-ink"
          >
            Selected interior design projects
          </h1>
          <p
            data-reveal-item
            className="mt-s5 max-w-[65ch] font-sans text-body text-ink-muted"
          >
            Residential and commercial interiors by Twelve Trees Elements, an interior design
            studio in Navi Mumbai. Choose a category to see complete projects, room by room.
          </p>
          <div data-reveal-item className="mt-s5">
            <WorkCategoryNav />
          </div>
        </div>

        <div ref={galleryRef} className="mt-s8 md:grid md:grid-cols-2 md:gap-x-s6 md:gap-y-s8 lg:block">
          {featuredProjects.map((project, index) => (
            <ProjectExhibit
              key={project.id}
              project={project}
              priority={index === 0}
              headingLevel="h2"
            />
          ))}
        </div>

        <div className="mt-s10">
          <TextLink href="/#contact">Tell us about your project</TextLink>
        </div>
      </SectionShell>
    </main>
  )
}
