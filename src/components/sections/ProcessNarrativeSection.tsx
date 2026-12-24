import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { motion } from '../../constants/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useReveal } from '../../hooks/useReveal'
import { homeProcess } from '../../data/home'

gsap.registerPlugin(ScrollTrigger)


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
          <div ref={introRef} className="lg:sticky lg:top-s10 lg:col-span-4 lg:self-start">
            <FolioLabel mark data-reveal-item>
              How we work
            </FolioLabel>
            <h2
              id="process-heading"
              data-reveal-item
              className="mt-s4 max-w-[14ch] font-display text-display-l lg:max-xl:text-[2.5rem] font-medium leading-[1.12] tracking-[-0.015em] text-ink"
            >
              Three stages, from first conversation to finished space.
            </h2>
            <p
              data-reveal-item
              className="mt-s5 max-w-[38ch] font-sans text-body-sm leading-relaxed text-ink-muted"
            >
              A clear process that lets you see the space before it is built, whether we carry
              out the work or you use your own contractor.
            </p>
            <div data-reveal-item className="mt-s4">
              <TextLink href="#contact">Discuss your project</TextLink>
            </div>
          </div>

          <div
            ref={trackRef}
            data-process-track
            className="relative mt-s7 lg:col-span-8 lg:mt-0 xl:col-span-7 xl:col-start-6"
          >
            <div
              ref={lineRef}
              data-process-line
              className="pointer-events-none absolute top-0 left-[5px] hidden h-full w-[1.5px] origin-top scale-y-0 bg-accent md:block"
              aria-hidden
            />

            <div className="md:pl-s7">
              {homeProcess.map((stage, index) => (
                <article
                  key={stage.title}
                  ref={(node) => {
                    stepRefs.current[index] = node
                  }}
                  className={`list-row-interactive border-line-bronze px-s3 py-s6 will-change-transform md:grid md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-s6 md:px-s4 lg:py-s7 ${
                    index === 0 ? 'border-y' : 'border-b'
                  }`}
                >
                  <div>
                    <span
                      aria-hidden
                      className="font-display text-numeral italic text-accent"
                    >
                      {stage.index}
                    </span>
                    <h3 className="mt-s2 font-display text-display-m font-medium leading-tight text-ink">
                      {stage.title}
                    </h3>
                  </div>
                  <div className="mt-s3 md:mt-s2">
                    <p className="max-w-[46ch] font-sans text-body-sm leading-relaxed text-ink-muted">
                      {stage.text}
                    </p>
                    <ul className="mt-s4 list-none space-y-s1 p-0">
                      {stage.steps.map((step) => (
                        <li
                          key={step}
                          className="flex items-center gap-s2 font-sans text-caption tracking-[0.02em] text-ink"
                        >
                          <span aria-hidden className="h-px w-3 bg-accent" />
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
