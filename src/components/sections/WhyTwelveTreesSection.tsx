import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { useReveal } from '../../hooks/useReveal'

const assurances = [
  {
    title: 'Design grounded in real spaces',
    copy: 'Every decision is tested against how a room will be used, built, touched, and lived with over time.',
  },
  {
    title: 'Craft visible in the details',
    copy: 'Material choices, joinery, finishes, and site execution are held to one coherent standard.',
  },
  {
    title: 'Clarity throughout the work',
    copy: 'Open communication keeps scope, decisions, and the path to handover understandable from beginning to end.',
  },
] as const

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
          <FolioLabel data-reveal-item className="text-bg/55">
            Why Twelve Trees
          </FolioLabel>
          <h2
            id="why-twelve-trees-heading"
            data-reveal-item
            className="mt-s5 max-w-[16ch] font-display text-display-hero font-medium text-bg"
          >
            Trust is built in the distance between an idea and its execution.
          </h2>

          <div className="mt-s9 lg:ml-[25%] lg:grid lg:grid-cols-3 lg:gap-s8">
            {assurances.map((assurance) => (
              <article
                key={assurance.title}
                data-reveal-item
                className="border-t border-bg/20 py-s6"
              >
                <h3 className="max-w-[18ch] font-display text-title font-medium leading-snug text-bg">
                  {assurance.title}
                </h3>
                <p className="mt-s4 max-w-[34ch] font-sans text-body-sm leading-relaxed text-bg/60">
                  {assurance.copy}
                </p>
              </article>
            ))}
          </div>

          <p
            data-reveal-item
            className="mt-s8 max-w-[44ch] font-display text-display-m leading-[1.25] text-bg/85 lg:ml-[25%]"
          >
            The result is not a signature look, but a space with lasting
            character—resolved with precision and made for the people within it.
          </p>
        </div>
      </SectionShell>
    </section>
  )
}
