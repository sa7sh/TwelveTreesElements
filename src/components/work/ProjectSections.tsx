import { lazy, Suspense, useCallback, useEffect, useState, type CSSProperties } from 'react'
import type { FeaturedProject } from '../../data/work/featuredProjects'
import { useReveal } from '../../hooks/useReveal'
import { goToProject } from '../../lib/goToProject'
import { queueScrollToHash } from '../../lib/scrollToHash'
import { ProjectWalk } from './ProjectWalk'

const GalleryLightbox = lazy(() =>
  import('./GalleryLightbox').then((m) => ({ default: m.GalleryLightbox })),
)

/** A category's projects, each in its own colour, with its own order of frames. */
export function ProjectSections({ projects }: { projects: readonly FeaturedProject[] }) {
  const [active, setActive] = useState<string>(projects[0]?.story.id ?? '')
  const [headerHeight, setHeaderHeight] = useState(0)

  // The switcher sticks directly beneath the site header.
  useEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const observer = new ResizeObserver(() => setHeaderHeight(header.offsetHeight))
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((e) => e.isIntersecting)
        if (entered) setActive(entered.target.id)
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    for (const { story } of projects) {
      const el = document.getElementById(story.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [projects])

  // Shared links such as /work/residential#amber-living.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (projects.some((h) => h.story.id === id)) return queueScrollToHash(id)
  }, [projects])

  return (
    <div>
      <nav
        aria-label="Projects"
        className="sticky z-30 border-y border-line bg-bg"
        style={{ top: headerHeight }}
      >
        <ul className="mx-auto flex max-w-[90rem] list-none justify-between px-s5 md:justify-start md:gap-s7 md:px-s7 lg:px-s8">
          {projects.map(({ story }) => (
            <li key={story.id}>
              <a
                href={`#${story.id}`}
                aria-current={active === story.id ? 'true' : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                  event.preventDefault()
                  goToProject(story.id)
                }}
                className="flex min-h-11 items-center border-b-2 border-transparent font-sans text-body-sm text-ink-muted transition-colors duration-150 hover:text-ink aria-[current=true]:border-accent aria-[current=true]:text-ink"
              >
                {story.shortTitle}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {projects.map((project) => (
        <Project key={project.story.id} project={project} />
      ))}
    </div>
  )
}

function Project({ project }: { project: FeaturedProject }) {
  const { story, photos } = project
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const introRef = useReveal<HTMLDivElement>({ preset: 'editorial' })

  return (
    <section
      id={story.id}
      aria-labelledby={`${story.id}-title`}
      className="overflow-x-clip bg-(--ground) py-s9 text-(--text) lg:py-s10"
      style={
        { '--ground': story.ground, '--text': story.text, '--muted': story.muted } as CSSProperties
      }
    >
      <div className="mx-auto w-full max-w-[90rem] px-s5 md:px-s7 lg:px-s8">
        <div ref={introRef} className="mb-s6 lg:mb-s7">
          <h2
            id={`${story.id}-title`}
            tabIndex={-1}
            data-reveal-item
            className="font-display text-[clamp(2.75rem,7.5vw,6.25rem)] leading-[1.05] tracking-[-0.025em] font-medium text-balance outline-none"
          >
            {story.title}
          </h2>
          <p
            data-reveal-item
            className="mt-s4 max-w-[42ch] font-display text-title leading-snug text-(--muted)"
          >
            {story.line}
          </p>
        </div>

        <ProjectWalk project={project} onOpen={setOpen} />

        <button
          type="button"
          onClick={() => setOpen(0)}
          className="mt-s6 inline-flex min-h-12 items-center border border-current px-s6 font-sans text-body-sm font-medium transition-colors duration-150 hover:bg-(--text) hover:text-(--ground) focus-visible:outline-current"
        >
          View all {photos.length} photos
          <span className="sr-only"> of {story.title}</span>
        </button>
      </div>

      {open !== null ? (
        <Suspense fallback={null}>
          <GalleryLightbox
            images={photos.map((p) => p.image)}
            index={open}
            label={story.title}
            onIndexChange={setOpen}
            onClose={close}
          />
        </Suspense>
      ) : null}
    </section>
  )
}
