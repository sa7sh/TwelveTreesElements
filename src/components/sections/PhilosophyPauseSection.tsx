import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { SectionShell } from '../layout/SectionShell'
import { aboutImage, studioValues } from '../../data/home'
import { workImageSrc, workImageSrcSet } from '../../data/work'
import { useReveal } from '../../hooks/useReveal'

/** Studio introduction: who we are, how we think, what we value. */
export function PhilosophyPauseSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'editorial' })

  return (
    <SectionShell
      id="philosophy"
      ariaLabelledby="philosophy-heading"
      width="wide"
      className="pb-s8 lg:pb-s9"
    >
      <div ref={ref} className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-s8">
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <FolioLabel mark data-reveal-item>
            About the studio
          </FolioLabel>
          <h2
            id="philosophy-heading"
            data-reveal-item
            className="mt-s4 max-w-[18ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink"
          >
            Interiors shaped around the people who live and work in them.
          </h2>
          <p
            data-reveal-item
            className="mt-s5 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted"
          >
            An interior design studio in Vashi, Navi Mumbai, designing homes,
            offices and hospitality spaces from first layout to final fitting.
          </p>
          <p
            data-reveal-item
            className="mt-s4 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted"
          >
            Every project starts with your brief, balancing how a space looks
            with how it works.
          </p>

          <ul className="mt-s6 list-none border-t border-line p-0">
            {studioValues.map((value) => (
              <li
                key={value.title}
                data-reveal-item
                className="grid gap-s2 border-b border-line py-s4 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-s5"
              >
                <h3 className="font-display text-title font-medium leading-snug text-ink">
                  {value.title}
                </h3>
                <p className="font-sans text-body-sm leading-relaxed text-ink-muted">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-s7 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-0">
          <ScrubRevealImage
            src={workImageSrc(aboutImage)}
            srcSet={workImageSrcSet(aboutImage)}
            sizes="(min-width: 1440px) 560px, (min-width: 1024px) 40vw, 100vw"
            alt={aboutImage.alt}
            width={aboutImage.width}
            height={aboutImage.height}
            plateClassName="aspect-[4/5] w-full max-h-[34rem] lg:max-h-none"
            imgClassName="object-[center_60%]"
          />
        </div>
      </div>
    </SectionShell>
  )
}
