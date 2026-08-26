import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { services } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function ServicesEditorialSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })

  return (
    <SectionShell
      id="services"
      ariaLabelledby="services-heading"
      width="wide"
      className="py-s8 lg:py-s9"
    >
      <div ref={ref}>
        <div className="lg:grid lg:grid-cols-12 lg:gap-s8">
          <FolioLabel data-reveal-item className="lg:col-span-3">
            Ways to work together
          </FolioLabel>
          <div className="mt-s5 lg:col-span-7 lg:col-start-5 lg:mt-0">
            <h2
              id="services-heading"
              data-reveal-item
              className="max-w-[15ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink"
            >
              A considered engagement for every scale of interior.
            </h2>
            <p
              data-reveal-item
              className="mt-s6 max-w-[48ch] font-sans text-body leading-relaxed text-ink-muted"
            >
              From a complete environment to one defining room or object, each
              commission receives the same design discipline and care in making.
            </p>
          </div>
        </div>

        <div className="mt-s9 border-t border-line">
          {services.map((offer) => (
            <article
              key={offer.index}
              data-reveal-item
              className="list-row-interactive border-b border-line px-s3 py-s8 lg:grid lg:grid-cols-12 lg:gap-s8 lg:px-s4"
            >
              <div className="lg:col-span-4">
                <span
                  aria-hidden
                  className="font-display text-numeral italic text-accent"
                >
                  {offer.index}
                </span>
                <h3 className="mt-s3 max-w-[18ch] font-display text-display-m font-medium leading-tight text-ink">
                  {offer.editorialTitle}
                </h3>
              </div>
              <p className="mt-s5 max-w-[48ch] font-sans text-body leading-relaxed text-ink-muted lg:col-span-5 lg:col-start-6 lg:mt-s2">
                {offer.editorialDefinition}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
