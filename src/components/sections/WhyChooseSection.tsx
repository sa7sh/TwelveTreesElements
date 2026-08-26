import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { whyChoose } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function WhyChooseSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'content' })

  return (
    <SectionShell
      id="why-choose"
      ariaLabelledby="why-heading"
      width="text"
      className="pt-s10 pb-s10"
    >
      <div ref={ref}>
        <FolioLabel data-reveal-item>Why Twelve Trees</FolioLabel>
        <h2
          id="why-heading"
          data-reveal-item
          className="mt-s3 font-sans text-title font-semibold text-ink"
        >
          Reasons to engage
        </h2>
        <p
          data-reveal-item
          className="mt-s3 max-w-[65ch] font-sans text-body-sm text-ink-muted"
        >
          After the work, the criteria.
        </p>

        <ol className="mt-s7 list-none space-y-s7 p-0 md:mt-s8 md:space-y-s8">
          {whyChoose.map((item) => (
            <li key={item.index} data-reveal-item>
              <p className="font-sans text-index font-medium tracking-[0.04em] text-ink-subtle">
                {item.index}
              </p>
              <h3 className="mt-s2 font-sans text-title font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-s3 max-w-[65ch] font-sans text-body text-ink-muted">
                {item.gloss}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  )
}
