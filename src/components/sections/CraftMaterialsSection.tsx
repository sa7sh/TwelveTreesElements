import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { SectionShell } from '../layout/SectionShell'
import { imageAlts, images } from '../../data/home'
import { motion } from '../../constants/motion'
import { useParallax } from '../../hooks/useParallax'
import { useReveal } from '../../hooks/useReveal'

export function CraftMaterialsSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const textRef = useParallax<HTMLDivElement>({
    yPercent: motion.parallax.text,
  })

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="section-accent-wash py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
        <div
          ref={ref}
          className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-s8"
        >
          <div className="border border-line-bronze lg:col-span-5 lg:col-start-2">
            <ScrubRevealImage
              src={images.craftDetail}
              alt={imageAlts.craftDetail}
              width={1536}
              height={1920}
              plateClassName="aspect-[4/5] w-full"
              imgClassName="object-[center_45%]"
            />
          </div>
          <div
            ref={textRef}
            className="mt-s8 will-change-transform lg:col-span-4 lg:col-start-8 lg:mt-0"
          >
            <FolioLabel mark data-reveal-item>
              Material and making
            </FolioLabel>
            <h2
              id="craft-heading"
              data-reveal-item
              className="mt-s4 max-w-[17ch] font-display text-display-l font-medium leading-[1.13] tracking-[-0.015em] text-ink"
            >
              Refinement begins where surfaces meet.
            </h2>
            <div
              data-reveal-item
              className="mt-s6 h-px w-12 bg-accent"
              aria-hidden
            />
            <p
              data-reveal-item
              className="mt-s6 max-w-[40ch] font-sans text-body-sm leading-relaxed text-ink-muted"
            >
              Honest materials, resolved junctions, and precise execution give a
              space its lasting calm.
            </p>
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
