import { lazy, Suspense, useCallback, useState } from 'react'
import type { WorkProject } from '../../data/work'
import { useReveal } from '../../hooks/useReveal'
import { WorkPicture } from './WorkPicture'

// Same viewer as the main gallery, loaded only after a project is opened.
const GalleryLightbox = lazy(() =>
  import('./GalleryLightbox').then((m) => ({ default: m.GalleryLightbox })),
)

type Props = {
  projects: readonly WorkProject[]
  /** Prefix for element ids (the category slug). */
  idPrefix: string
}

type OpenState = { project: WorkProject; index: number } | null

/**
 * One cover per project folder. Each opens the shared lightbox with that
 * project's images only, starting at its cover. Mobile: a swipeable row;
 * tablet: two columns; desktop: four.
 */
export function ProjectShowcase({ projects, idPrefix }: Props) {
  const [open, setOpen] = useState<OpenState>(null)
  const close = useCallback(() => setOpen(null), [])
  const setIndex = useCallback(
    (index: number) => setOpen((s) => (s ? { ...s, index } : s)),
    [],
  )
  const listRef = useReveal<HTMLUListElement>({ preset: 'quiet' })

  return (
    <>
      <ul
        ref={listRef}
        className="-mx-s5 flex list-none snap-x snap-mandatory scroll-px-s5 gap-s4 overflow-x-auto px-s5 pb-s2 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-x-s6 md:gap-y-s8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-x-s5"
      >
        {projects.map((project, i) => {
          const metaId = `${idPrefix}-project-${project.id}-meta`
          return (
            <li
              key={project.id}
              data-reveal-item
              className="w-[80%] shrink-0 snap-start sm:w-[46%] md:w-auto"
            >
              <article className="group relative">
                <div className="aspect-[4/5] overflow-hidden bg-line/40">
                  <WorkPicture
                    image={project.cover}
                    sizes="(min-width: 1440px) 320px, (min-width: 1024px) 24vw, (min-width: 768px) 46vw, 80vw"
                    className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>
                <div className="mt-s4 border-t border-line pt-s4">
                  <span aria-hidden="true" className="block font-display text-body text-accent italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-s1 font-display text-title leading-snug font-medium tracking-[0.02em] text-ink">
                    <button
                      type="button"
                      onClick={() =>
                        setOpen({ project, index: Math.max(0, project.images.indexOf(project.cover)) })
                      }
                      aria-describedby={metaId}
                      className="text-left transition-colors duration-150 after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                    >
                      {project.name}
                    </button>
                  </h3>
                </div>
                <p
                  id={metaId}
                  className="mt-s2 flex items-center gap-s2 font-sans text-body-sm text-ink-muted"
                >
                  <span>
                    {project.images.length} images
                    <span className="sr-only">. Opens in gallery</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </p>
              </article>
            </li>
          )
        })}
      </ul>

      {open ? (
        <Suspense fallback={null}>
          <GalleryLightbox
            key={open.project.id}
            images={open.project.images}
            index={open.index}
            label={open.project.name}
            onIndexChange={setIndex}
            onClose={close}
          />
        </Suspense>
      ) : null}
    </>
  )
}
