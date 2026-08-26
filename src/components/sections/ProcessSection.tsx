import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { processSteps } from '../../data/home'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useReveal } from '../../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

export function ProcessSection() {
  const stackRef = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const headerRef = useReveal<HTMLDivElement>({ preset: 'content', stagger: 0 })
  const desktopRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = desktopRef.current
    if (!root || reduced) return

    const steps = root.querySelectorAll<HTMLElement>('[data-process-step]')
    const triggers: ScrollTrigger[] = []

    steps.forEach((step, index) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        }),
      )
    })

    return () => triggers.forEach((t) => t.kill())
  }, [reduced])

  return (
    <SectionShell
      id="process"
      ariaLabelledby="process-heading"
      width="wide"
      className="pt-s10 pb-s10"
    >
      <div ref={headerRef}>
        <FolioLabel data-reveal-item>How we work</FolioLabel>
        <h2
          id="process-heading"
          data-reveal-item
          className="mt-s3 max-w-[40ch] font-sans text-title font-semibold text-ink"
        >
          From first conversation to finished space.
        </h2>
      </div>

      <div
        ref={desktopRef}
        className="relative mt-s8 hidden min-h-[50vh] lg:block"
      >
        <div
          className="pointer-events-none absolute top-[1.1rem] right-0 left-0 h-px bg-line"
          aria-hidden
        />
        <ol className="relative grid list-none grid-cols-3 gap-s7 p-0">
          {processSteps.map((step, index) => (
            <li key={step.index} data-process-step>
              <p className="font-sans text-index font-medium tracking-[0.04em] text-ink-subtle">
                {step.index}
              </p>
              <h3
                className={`mt-s2 font-sans text-title font-semibold transition-colors duration-300 ${
                  active === index ? 'text-ink' : 'text-ink-muted'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-s3 max-w-[36ch] font-sans text-body-sm transition-colors duration-300 ${
                  active === index ? 'text-ink-muted' : 'text-ink-subtle'
                }`}
              >
                {step.gloss}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div ref={stackRef} className="mt-s8 space-y-s8 lg:hidden">
        {processSteps.map((step) => (
          <div key={step.index} data-reveal-item>
            <p className="font-sans text-index font-medium tracking-[0.04em] text-ink-subtle">
              {step.index}
            </p>
            <h3 className="mt-s2 font-sans text-title font-semibold text-ink">
              {step.title}
            </h3>
            <p className="mt-s3 font-sans text-body-sm text-ink-muted">
              {step.gloss}
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
