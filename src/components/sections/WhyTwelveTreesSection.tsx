import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { homePrinciples } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function WhyTwelveTreesSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'content' })

  return (
    <section
      id="why-twelve-trees"
      aria-labelledby="why-twelve-trees-heading"
      className="bg-bg-inverse py-s8 text-bg lg:py-s9"
    >
      <SectionShell width="wide" as="div" className="overflow-hidden">
        <div ref={ref}>
          <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s8">
            <div className="lg:col-span-7">
              <FolioLabel data-reveal-item className="text-bg/55">
                Why Twelve Trees Elements
              </FolioLabel>
              <h2
                id="why-twelve-trees-heading"
                data-reveal-item
                className="mt-s4 max-w-[18ch] text-balance font-display text-display-l font-medium leading-[1.1] tracking-[-0.015em] text-bg lg:text-display-xl"
              >
                The principles behind every project we take on.
              </h2>
            </div>
          </div>

          <div className="mt-s7 grid gap-x-s7 md:grid-cols-3 lg:mt-s8">
            {homePrinciples.map((principle, index) => (
              <article
                key={principle.title}
                data-reveal-item
                className="border-t border-bg/20 py-s5 lg:py-s6"
              >
                <span aria-hidden className="font-display text-index italic text-bg/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-s2 max-w-[20ch] font-display text-title font-medium leading-snug text-bg">
                  {principle.title}
                </h3>
                <p className="mt-s3 max-w-[36ch] font-sans text-body-sm leading-relaxed text-bg/65">
                  {principle.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
