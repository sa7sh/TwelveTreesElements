import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { imageAlts, images } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

export function PhilosophySection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'editorial' })

  return (
    <SectionShell
      id="philosophy"
      ariaLabelledby="philosophy-heading"
      width="wide"
      className="pt-s10 pb-s10"
    >
      <div ref={ref} className="grid gap-s7 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <FolioLabel data-reveal-item>Philosophy</FolioLabel>
          <h2
            id="philosophy-heading"
            data-reveal-item
            className="mt-s3 max-w-[20ch] font-display text-display-m font-medium leading-[1.15] tracking-[-0.01em] text-ink md:text-display-l"
          >
            We remove until
            <br />
            the room can breathe.
          </h2>
          <div className="mt-s8 max-w-[65ch] md:mt-s9">
            <div
              data-reveal-item
              className="mb-s6 aspect-[4/3] max-h-48 overflow-hidden lg:hidden"
            >
              <img
                src={images.philosophyDetail}
                alt={imageAlts.philosophyDetail}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="img-cover"
              />
            </div>
            <p
              data-reveal-item
              className="font-sans text-body leading-relaxed text-ink-muted"
            >
              Plans follow how people actually live and work. Materials stay
              honest. Delivery stays clear — from first conversation through
              finished space in Mumbai and Navi Mumbai.
            </p>
            <ul className="mt-s7 space-y-s5">
              {[
                'Craft you can touch',
                'Fit to real life',
                'Clarity in every decision',
              ].map((item) => (
                <li
                  key={item}
                  data-reveal-item
                  className="font-sans text-body-sm font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div data-reveal-item className="mt-s6">
              <TextLink href="/work">Selected work</TextLink>
            </div>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div data-reveal-item className="aspect-[3/4] overflow-hidden">
            <img
              src={images.philosophyDetail}
              alt={imageAlts.philosophyDetail}
              width={900}
              height={1200}
              loading="lazy"
              decoding="async"
              className="img-cover"
            />
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
