import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { motion } from '../../constants/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useReveal } from '../../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

const beats = [
  {
    title: 'Listening',
    copy: 'We begin with the life the space needs to hold—its rituals, ambitions, constraints, and quiet details.',
  },
  {
    title: 'Shaping',
    copy: 'A clear spatial idea emerges from those conversations, giving every later decision a reason.',
  },
  {
    title: 'Refining',
    copy: 'Plans, materials, light, and proportion are resolved together until the whole feels inevitable.',
  },
  {
    title: 'Making',
    copy: 'Design intent stays close to the site, with careful coordination and attention at every junction.',
  },
  {
    title: 'Delivering',
    copy: 'The final space is handed over with clarity, considered down to the way it will be lived in.',
  },
] as const

export function ProcessNarrativeSection() {
  const introRef = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const trackRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const track = trackRef.current
    const line = lineRef.current
    if (!track || !line) return

    const steps = stepRefs.current.filter(Boolean) as HTMLElement[]
    if (steps.length === 0) return

    if (reduced) {
      gsap.set(steps, { opacity: 1, y: 0 })
      gsap.set(line, { scaleY: 1, transformOrigin: 'top center' })
      return
    }

    gsap.set(line, { scaleY: 0, transformOrigin: 'top center' })
    gsap.set(steps, { opacity: 0.35 })

    const ctx = gsap.context(() => {
      const viewLine = '45%'

      gsap.to(line, {
        scaleY: 1,
        ease: motion.ease.scrub,
        scrollTrigger: {
          trigger: track,
          start: `top ${viewLine}`,
          end: `bottom ${viewLine}`,
          scrub: motion.scrub.tight,
          invalidateOnRefresh: true,
        },
      })

      steps.forEach((step) => {
        gsap.to(step, {
          opacity: 1,
          ease: motion.ease.scrub,
          scrollTrigger: {
            trigger: step,
            start: `top ${viewLine}`,
            end: `center ${viewLine}`,
            scrub: motion.scrub.tight,
            invalidateOnRefresh: true,
          },
        })
      })
    }, track)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-elevated py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
        <div className="lg:grid lg:grid-cols-12 lg:gap-s8">
          <div ref={introRef} className="lg:col-span-4">
            <FolioLabel mark data-reveal-item>
              How a project unfolds
            </FolioLabel>
            <h2
              id="process-heading"
              data-reveal-item
              className="mt-s4 max-w-[12ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink"
            >
              Carried carefully, from first thought to final detail.
            </h2>
            <p
              data-reveal-item
              className="mt-s6 max-w-[34ch] font-sans text-body-sm leading-relaxed text-ink-muted"
            >
              The process is collaborative and calm: enough structure to keep
              the work clear, enough openness for the right idea to emerge.
            </p>
          </div>

          <div
            ref={trackRef}
            data-process-track
            className="relative mt-s9 lg:col-span-7 lg:col-start-6 lg:mt-0"
          >
            <div
              ref={lineRef}
              data-process-line
              className="pointer-events-none absolute top-0 left-[5px] hidden h-full w-[1.5px] origin-top scale-y-0 bg-accent md:block"
              aria-hidden
            />

            <div className="md:pl-s7">
              {beats.map((beat, index) => {
                const numeral = String(index + 1).padStart(2, '0')
                return (
                  <article
                    key={beat.title}
                    ref={(node) => {
                      stepRefs.current[index] = node
                    }}
                    className={`list-row-interactive border-line-bronze px-s3 will-change-transform md:grid md:grid-cols-5 md:gap-s6 md:px-s4 ${
                      index === 0 ? 'border-y' : 'border-b'
                    } py-s8`}
                  >
                    <div className="md:col-span-2">
                      <span
                        aria-hidden
                        className="font-display text-numeral italic text-accent"
                      >
                        {numeral}
                      </span>
                      <h3 className="mt-s3 font-display text-display-m font-medium leading-tight text-ink">
                        {beat.title}
                      </h3>
                    </div>
                    <p className="mt-s4 max-w-[42ch] font-sans text-body-sm leading-relaxed text-ink-muted md:col-span-3 md:mt-s2">
                      {beat.copy}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
