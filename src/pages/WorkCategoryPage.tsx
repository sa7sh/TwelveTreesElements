import { useMemo } from 'react'
import { Link } from 'react-router'
import { FolioLabel } from '../components/common/FolioLabel'
import { TextLink } from '../components/common/TextLink'
import { SectionShell } from '../components/layout/SectionShell'
import { ProjectIndex } from '../components/work/ProjectIndex'
import { PortfolioGallery } from '../components/work/PortfolioGallery'
import { ProjectShowcase } from '../components/work/ProjectShowcase'
import { RelatedWorkCategories } from '../components/work/RelatedWorkCategories'
import { ProjectSections } from '../components/work/ProjectSections'
import { WorkContactCta } from '../components/work/WorkContactCta'
import { WorkPicture } from '../components/work/WorkPicture'
import { articlePath, getArticle, type Article } from '../data/blog'
import type { WorkCategory } from '../data/work'
import { featuredProjects, type FeaturedProject } from '../data/work/featuredProjects'
import { useReveal } from '../hooks/useReveal'

type Props = { category: WorkCategory }

/**
 * One template, two compositions: Residential and Commercial (each project in
 * its own section, introduced by one shared panel) and Bespoke Furniture
 * (image | text, dark approach band). Copy is in src/data/work/categories.ts,
 * the projects in src/data/work/projectStories.ts.
 */
export function WorkCategoryPage({ category }: Props) {
  const id = category.slug
  const approachRef = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const considerRef = useReveal<HTMLDivElement>({ preset: 'quiet' })
  const journal = category.journal
    .map((slug) => getArticle(slug))
    .filter((a): a is Article => Boolean(a))
  const projects = useMemo(() => featuredProjects(category), [category])
  const dark = id === 'bespoke-furniture'

  return (
    <main id="main">
      <Hero category={category} projects={projects} />

      {projects.length ? (
        <div className="mt-s8 lg:mt-s9">
          <ProjectSections key={id} projects={projects} />
        </div>
      ) : null}

      {/* Approach */}
      <section
        aria-labelledby={`${id}-approach`}
        className={dark ? 'mt-s9 bg-bg-inverse text-bg lg:mt-s10' : 'mt-s9 lg:mt-s10'}
      >
        <SectionShell as="div" width="wide" className={dark ? 'py-s9 lg:py-s10' : ''}>
          <div ref={approachRef} className="lg:grid lg:grid-cols-12 lg:gap-s8">
            <div className="lg:col-span-5">
              <FolioLabel mark data-reveal-item className={dark ? 'text-bg/55!' : ''}>
                Our approach
              </FolioLabel>
              <h2
                id={`${id}-approach`}
                data-reveal-item
                className="mt-s4 max-w-[18ch] font-display text-display-l leading-[1.12] font-medium tracking-[-0.015em]"
              >
                {category.approach.heading}
              </h2>
              {category.approach.quote ? (
                <blockquote
                  data-reveal-item
                  className="mt-s7 hidden border-l border-accent pl-s5 font-display text-title text-accent italic lg:block"
                >
                  <p>“{category.approach.quote}”</p>
                </blockquote>
              ) : null}
            </div>
            <div className="mt-s6 space-y-s5 lg:col-span-6 lg:col-start-7 lg:mt-s2">
              {category.approach.paragraphs.map((p) => (
                <p
                  key={p}
                  data-reveal-item
                  className={`max-w-[60ch] font-sans text-body leading-relaxed ${dark ? 'text-bg/75' : 'text-ink-muted'}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </SectionShell>
      </section>

      {/* Gallery (categories with project sections skip it) */}
      {projects.length ? null : (
        <SectionShell
          width="wide"
          className="mt-s9 lg:mt-s10"
          ariaLabelledby={`${id}-gallery`}
        >
          <div className="mb-s6 flex flex-col gap-s3 md:flex-row md:items-end md:justify-between md:gap-s8">
            <div>
              <FolioLabel mark>Gallery</FolioLabel>
              <h2
                id={`${id}-gallery`}
                className="mt-s4 font-display text-display-l leading-[1.1] font-medium tracking-[-0.015em] text-ink"
              >
                {category.gallery.heading}
              </h2>
            </div>
            <p className="max-w-[44ch] font-sans text-body-sm leading-relaxed text-ink-muted">
              {category.gallery.intro}
            </p>
          </div>
          <PortfolioGallery category={category} headingId={`${id}-gallery`} />
        </SectionShell>
      )}

      {/* Considerations */}
      <SectionShell
        width="wide"
        className="mt-s9 lg:mt-s10"
        ariaLabelledby={`${id}-considerations`}
      >
        <div ref={considerRef}>
          <div className="lg:grid lg:grid-cols-12 lg:gap-s8">
            <h2
              id={`${id}-considerations`}
              data-reveal-item
              className="max-w-[18ch] font-display text-display-l leading-[1.12] font-medium tracking-[-0.015em] text-ink lg:col-span-5"
            >
              {category.considerations.heading}
            </h2>
            {category.considerations.intro ? (
              <p
                data-reveal-item
                className="mt-s5 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted lg:col-span-6 lg:col-start-7 lg:mt-s2"
              >
                {category.considerations.intro}
              </p>
            ) : null}
          </div>
          <ol className="mt-s8 grid list-none gap-x-s8 border-t border-line p-0 md:grid-cols-2">
            {category.considerations.points.map((point, i) => (
              <li
                key={point.title}
                data-reveal-item
                className="border-b border-line py-s6 md:py-s7"
              >
                <span aria-hidden="true" className="font-display text-title text-accent italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-s2 font-display text-title font-medium text-ink">{point.title}</h3>
                <p className="mt-s3 max-w-[52ch] font-sans text-body-sm leading-relaxed text-ink-muted">
                  {point.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </SectionShell>

      {/* Project showcase: one explorable gallery per project folder */}
      {category.showcase && !projects.length ? (
        <SectionShell
          width="wide"
          className="mt-s9 lg:mt-s10"
          ariaLabelledby={`${id}-projects`}
        >
          <div className="mb-s7 flex flex-col gap-s3 md:flex-row md:items-end md:justify-between md:gap-s8">
            <div>
              <FolioLabel mark>{category.showcase.label}</FolioLabel>
              <h2
                id={`${id}-projects`}
                className="mt-s4 font-display text-display-l leading-[1.1] font-medium tracking-[-0.015em] text-ink"
              >
                {category.showcase.heading}
              </h2>
            </div>
            <p className="max-w-[44ch] font-sans text-body-sm leading-relaxed text-ink-muted">
              {category.showcase.intro}
            </p>
          </div>
          <ProjectShowcase projects={category.showcase.projects} idPrefix={id} />
        </SectionShell>
      ) : null}

      {/* Scope + journal links */}
      <SectionShell width="wide" className="mt-s9 lg:mt-s10" ariaLabelledby={`${id}-scope`}>
        <div className="grid gap-s8 border border-line bg-bg-elevated p-s5 md:p-s7 lg:grid-cols-12 lg:gap-s8 lg:p-s8">
          <div className="lg:col-span-6">
            <h2 id={`${id}-scope`} className="font-display text-display-m font-medium text-ink">
              {category.scope.heading}
            </h2>
            <ul className="mt-s5 list-none p-0">
              {category.scope.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-s3 border-b border-line py-s3 font-sans text-body-sm text-ink last:border-b-0"
                >
                  <span aria-hidden="true" className="mt-[0.6em] h-px w-s4 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <TextLink href="/about#services" className="mt-s4">
              See all Twelve Trees Elements services
            </TextLink>
          </div>
          {journal.length ? (
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-sans text-caption font-medium tracking-[0.08em] text-ink-subtle uppercase">
                From the Journal
              </h2>
              <ul className="mt-s4 list-none p-0">
                {journal.map((a) => (
                  <li key={a.slug} className="border-b border-line last:border-b-0">
                    <Link
                      to={articlePath(a)}
                      className="group flex min-h-14 items-center justify-between gap-s4 py-s3 font-display text-body leading-snug lg:text-[1.1875rem] text-ink transition-colors duration-150 hover:text-accent"
                    >
                      {a.title}
                      <span aria-hidden="true" className="font-sans text-body-sm transition-transform duration-150 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <TextLink href="/blog" className="mt-s2">
                Read more interior design ideas in the Journal
              </TextLink>
            </div>
          ) : null}
        </div>
      </SectionShell>

      {/* Related categories */}
      <SectionShell width="wide" className="mt-s9 lg:mt-s10" ariaLabelledby={`${id}-related`}>
        <FolioLabel mark>Explore more work</FolioLabel>
        <h2
          id={`${id}-related`}
          className="mt-s4 mb-s7 font-display text-display-m font-medium text-ink"
        >
          Continue through the portfolio
        </h2>
        <RelatedWorkCategories category={category} />
      </SectionShell>

      <SectionShell
        width="wide"
        className="mt-s9 pb-nav-safe md:pb-s10 lg:mt-s10"
        ariaLabelledby={`${id}-cta`}
      >
        <WorkContactCta heading={category.cta.heading} text={category.cta.text} headingId={`${id}-cta`} />
      </SectionShell>
    </main>
  )
}

function Hero({ category, projects }: Props & { projects: readonly FeaturedProject[] }) {
  const id = category.slug
  const heading = (
    <>
      <FolioLabel mark className="text-accent!">
        {category.eyebrow}
      </FolioLabel>
      <h1
        id={`${id}-heading`}
        className="mt-s4 max-w-[18ch] font-display text-display-l leading-[1.08] font-medium tracking-[-0.02em] text-ink xl:text-[3.5rem]"
      >
        {category.headline}
      </h1>
    </>
  )
  const copy = (
    <>
      <p className="max-w-[44ch] font-display text-title leading-snug text-ink">{category.intro}</p>
      {category.summary.map((p) => (
        <p key={p} className="mt-s4 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted">
          {p}
        </p>
      ))}
    </>
  )

  if (projects.length) {
    return (
      <SectionShell width="wide" className="pt-s7 md:pt-s8" ariaLabelledby={`${id}-heading`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s8">
          <div className="lg:col-span-7">{heading}</div>
          <div className="mt-s6 lg:col-span-5 lg:mt-0">{copy}</div>
        </div>
        <div className="mt-s7 lg:mt-s8">
          <ProjectIndex key={id} projects={projects} />
        </div>
      </SectionShell>
    )
  }

  const imageFirst = id === 'bespoke-furniture'
  return (
    <SectionShell width="wide" className="pt-s7 md:pt-s8" ariaLabelledby={`${id}-heading`}>
      <div className="grid gap-s7 lg:grid-cols-12 lg:items-center lg:gap-s8">
        <div className={`lg:col-span-5 ${imageFirst ? 'lg:order-2 lg:col-start-8' : ''}`}>
          {heading}
          <div className="mt-s6">{copy}</div>
        </div>
        <div
          className={`aspect-[4/3] overflow-hidden bg-line/40 lg:aspect-[5/4] ${
            imageFirst ? 'lg:order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1' : 'lg:col-span-7'
          }`}
        >
          <WorkPicture
            image={category.hero}
            sizes="(min-width: 1440px) 760px, (min-width: 1024px) 56vw, 100vw"
            priority
            className="img-cover"
          />
        </div>
      </div>
    </SectionShell>
  )
}
