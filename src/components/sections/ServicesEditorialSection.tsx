import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { serviceModes } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

/** Services: the four ways clients can engage the studio, in the editorial list rhythm. */
export function ServicesEditorialSection() {
  const introRef = useReveal<HTMLDivElement>({ preset: 'quiet' })
  const modesRef = useReveal<HTMLDivElement>({ preset: 'quiet' })

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-accent-wash py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
        <div ref={introRef} className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s8">
          <div className="lg:col-span-7">
            <FolioLabel mark data-reveal-item>
              Services
            </FolioLabel>
            <h2
              id="services-heading"
              data-reveal-item
              className="mt-s4 max-w-[20ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink"
            >
              Interior design for homes and businesses, from concept to completion.
            </h2>
          </div>
        </div>

        <div ref={modesRef} className="mt-s7 lg:mt-s8">
          <div className="border-t border-line-bronze">
            {serviceModes.map((mode) => (
              <article
                key={mode.index}
                data-reveal-item
                className="list-row-interactive border-b border-line-bronze px-s3 py-s6 lg:grid lg:grid-cols-12 lg:gap-s7 lg:px-s4"
              >
                <div className="lg:col-span-4">
                  <span aria-hidden className="font-display text-index italic text-accent">
                    {mode.index}
                  </span>
                  <h3 className="mt-s2 max-w-[20ch] font-display text-title font-medium leading-snug text-ink lg:text-display-m lg:leading-tight">
                    {mode.title}
                  </h3>
                </div>
                <div className="mt-s3 lg:col-span-8 lg:mt-s1">
                  <p className="max-w-[60ch] font-sans text-body-sm leading-relaxed text-ink-muted lg:text-body">
                    {mode.text}
                  </p>
                  {'href' in mode ? (
                    <div className="mt-s2">
                      <TextLink href={mode.href}>{mode.linkLabel}</TextLink>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
