import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { SectionShell } from '../layout/SectionShell'
import { imageAlts, images } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function PhilosophyPauseSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })

  return (
    <SectionShell
      id="philosophy"
      ariaLabelledby="philosophy-heading"
      width="wide"
      className="py-s9 lg:py-s10"
    >
      <div ref={ref}>
        <div className="mx-auto max-w-[56rem] text-center">
          <FolioLabel data-reveal-item>Studio philosophy</FolioLabel>
          <h2
            id="philosophy-heading"
            data-reveal-item
            className="mt-s5 font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink lg:text-display-xl"
          >
            We remove until the room can breathe.
          </h2>
          <p
            data-reveal-item
            className="mx-auto mt-s6 max-w-[42ch] font-sans text-body-sm leading-relaxed text-ink-muted"
          >
            Every decision is measured against how the space will feel, age,
            and be lived in.
          </p>
        </div>

        <div className="mx-auto mt-s8 max-w-[34rem] lg:mt-s9">
          <ScrubRevealImage
            src={images.philosophyDetail}
            alt={imageAlts.philosophyDetail}
            width={1400}
            height={840}
            plateClassName="aspect-[5/3] w-full"
            imgClassName="object-[center_40%]"
          />
        </div>
      </div>
    </SectionShell>
  )
}
