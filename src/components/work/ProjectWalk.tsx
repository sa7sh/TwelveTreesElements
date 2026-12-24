import { useEffect, useRef, useState } from 'react'
import type { FeaturedProject } from '../../data/work/featuredProjects'
import { ProjectPhotoButton } from './ProjectPhotoButton'

type Props = { project: FeaturedProject; onOpen: (index: number) => void }

/** Focus for photographs that are trimmed. */
const POSITIONS: Readonly<Record<string, string | undefined>> = {
  'amber-living-03': '50% 22%',
  'amber-living-04': '64% 50%',
  'amber-living-05': '50% 45%',
}

/** Very tall photographs and panoramas are trimmed to these, so frames stay alike. */
const MIN_RATIO = 2 / 3
const MAX_RATIO = 1.6

/**
 * A sideways walk through one project. Every photograph sits in the same
 * rounded rectangle and keeps its own proportions, within limits.
 */
export function ProjectWalk({ project, onOpen }: Props) {
  const { title } = project.story
  const trackRef = useRef<HTMLUListElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  // Only the ends are state: the bar moves on every scroll step, so it is written directly.
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () => {
      const max = track.scrollWidth - track.clientWidth
      const progress = max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 1
      if (barRef.current) barRef.current.style.transform = `scaleX(${0.08 + progress * 0.92})`
      setAtStart(progress <= 0.005)
      setAtEnd(progress >= 0.995)
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function step(direction: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({
      left: direction * track.clientWidth * 0.7,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  const control =
    'flex h-12 w-20 items-center justify-center rounded-full border border-current hover:opacity-70 focus-visible:outline-current disabled:opacity-35'

  return (
    <div>
      <ul
        ref={trackRef}
        // Runs to both screen edges while its first photograph lines up with the page.
        className="mx-[calc(-1*var(--edge))] flex list-none snap-x scroll-px-(--edge) overflow-x-auto px-(--edge) py-s2 [--edge:calc(max(0px,(100vw-90rem)/2)+var(--gutter))] [--gutter:var(--spacing-s5)] [scrollbar-width:none] md:[--gutter:var(--spacing-s7)] lg:[--gutter:var(--spacing-s8)] gap-s4 md:gap-s6"
      >
        {project.photos.map((photo, i) => {
          const { slug, width, height } = photo.image
          const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, width / height))
          return (
            <li key={slug} className="shrink-0 snap-start">
              <ProjectPhotoButton
                photo={photo}
                onOpen={() => onOpen(i)}
                // Frames crop wide photographs to height, so ask for the uncropped width.
                sizes={`(min-width: 768px) ${Math.round(Math.max(ratio, width / height) * 640)}px, ${Math.round(Math.max(ratio, width / height) * 88)}vw`}
                position={POSITIONS[slug]}
                className="h-[min(88vw,66vh)] max-w-[82vw] rounded-[2.5rem] md:h-[clamp(22rem,66vh,40rem)]"
                style={{ aspectRatio: ratio }}
              />
              <p aria-hidden="true" className="mt-s3 pl-s5 font-sans text-body-sm">
                {photo.room}
              </p>
            </li>
          )
        })}
      </ul>
      <div className="mt-s6 flex items-center gap-s4">
        <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-current/20">
          <span
            ref={barRef}
            className="block h-full w-full origin-left rounded-full bg-current"
            style={{ transform: 'scaleX(0.08)' }}
          />
        </span>
        <button type="button" className={control} onClick={() => step(-1)} disabled={atStart} aria-label={`Previous photos, ${title}`}>
          <Arrow className="rotate-180" />
        </button>
        <button type="button" className={control} onClick={() => step(1)} disabled={atEnd} aria-label={`Next photos, ${title}`}>
          <Arrow />
        </button>
      </div>
    </div>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  )
}
