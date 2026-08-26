import { FolioLabel } from '../common/FolioLabel'
import { ProjectChapter } from '../projects/ProjectChapter'
import { SectionShell } from '../layout/SectionShell'
import {
  featuredProjects,
  homepageChapterImages,
} from '../../data/projects'

const commercialProject =
  featuredProjects.find((project) => project.chapter === 'commercial') ??
  featuredProjects[0]

export function CommercialFeatureSection() {
  return (
    <section
      id="commercial-project"
      aria-labelledby="commercial-project-heading"
      className="section-elevated py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
        <div className="mb-s8 border-b border-line pb-s5 lg:mb-s9">
          <FolioLabel mark>Commercial perspective</FolioLabel>
          <p className="mt-s3 max-w-[38ch] font-display text-display-m leading-[1.2] text-ink">
            Clear geometry, made for the pace of work.
          </p>
        </div>
        <ProjectChapter
          project={commercialProject}
          image={homepageChapterImages.commercial}
          layout="commercial"
          headingLevel="h2"
          showCta
          breakScale
        />
        <span id="commercial-project-heading" className="sr-only">
          {commercialProject.title}
        </span>
      </SectionShell>
    </section>
  )
}
