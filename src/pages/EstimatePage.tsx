import { EstimateCalculator } from '../components/estimate/EstimateCalculator'
import { SectionShell } from '../components/layout/SectionShell'
import { estimatePage } from '../data/estimate'

export function EstimatePage() {
  return (
    <main id="main">
      <SectionShell
        width="wide"
        className="pt-s7 pb-s9 md:pt-s8 lg:pb-s10"
        ariaLabelledby="estimate-heading"
      >
        <div className="lg:grid lg:grid-cols-12 lg:gap-s8">
          <div className="lg:col-span-5 lg:pt-s5">
            <p className="flex items-center gap-s3 font-sans text-caption font-semibold tracking-[0.2em] text-accent uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-accent/50" />
              {estimatePage.eyebrow}
            </p>
            <h1
              id="estimate-heading"
              className="mt-s5 font-display text-[2.5rem] leading-[1.05] font-medium tracking-[-0.025em] text-ink md:text-[3.25rem] lg:text-[2.5rem] xl:text-[3.25rem] min-[87.5rem]:text-[3.75rem]"
            >
              {estimatePage.heading}
            </h1>
            <p className="mt-s5 max-w-[40ch] font-sans text-body leading-relaxed text-ink-muted">
              {estimatePage.intro}
            </p>
          </div>
          <div className="mt-s7 lg:col-span-7 lg:mt-0">
            <EstimateCalculator />
          </div>
        </div>
      </SectionShell>
    </main>
  )
}
