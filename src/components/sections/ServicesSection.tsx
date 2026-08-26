import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { services } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function ServicesSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })

  return (
    <SectionShell
      id="services"
      ariaLabelledby="services-heading"
      width="text"
      className="pt-s10 pb-s10"
    >
      <div ref={ref}>
        <FolioLabel data-reveal-item>Services</FolioLabel>
        <h2
          id="services-heading"
          data-reveal-item
          className="mt-s3 font-sans text-title font-semibold text-ink"
        >
          Ways to work with us.
        </h2>

        <ol className="mt-s7 list-none space-y-s8 p-0">
          {services.map((offer) => (
            <li key={offer.index} data-reveal-item>
              <p className="font-sans text-index font-medium tracking-[0.04em] text-ink-subtle">
                {offer.index}
              </p>
              <h3 className="mt-s2 font-sans text-title font-semibold text-ink">
                {offer.title}
              </h3>
              <p className="mt-s3 max-w-[65ch] font-sans text-body text-ink-muted">
                {offer.definition}
              </p>
              <ul className="mt-s4 list-none space-y-s2 p-0">
                {offer.inclusions.map((line) => (
                  <li
                    key={line}
                    className="font-sans text-caption text-ink-subtle"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  )
}
