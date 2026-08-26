import { FolioLabel } from '../common/FolioLabel'
import { ProjectChapter } from '../projects/ProjectChapter'
import { SectionShell } from '../layout/SectionShell'
import {
  featuredProjects,
  homepageChapterImages,
} from '../../data/projects'

const residentialProject =
  featuredProjects.find((project) => project.chapter === 'residential') ??
  featuredProjects[0]

export function ResidentialFeatureSection() {
  return (
    <SectionShell
      id="residential-project"
      ariaLabelledby="residential-project-heading"
      width="wide"
      className="py-s8 lg:py-s9"
    >
      <div className="mb-s8 border-b border-line pb-s5 lg:mb-s9">
        <FolioLabel mark>Featured residence</FolioLabel>
        <p className="mt-s3 max-w-[34ch] font-display text-display-m leading-[1.2] text-ink">
          A quieter rhythm for everyday life.
        </p>
      </div>
      <ProjectChapter
        project={residentialProject}
        image={homepageChapterImages.residential}
        layout="residential"
        headingLevel="h2"
        showCta
        className="[&_h2]:scroll-mt-s10"
      />
      <span id="residential-project-heading" className="sr-only">
        {residentialProject.title}
      </span>
    </SectionShell>
  )
}
