import { FolioLabel } from '../common/FolioLabel'
import { SectionShell } from '../layout/SectionShell'
import { testimonials, type Testimonial } from '../../data/testimonials'
import { useReveal } from '../../hooks/useReveal'

/** Cards needed for one run of the strip to be wider than a large screen. */
const MIN_CARDS = 8

/**
 * Client words in a strip that keeps moving sideways. It rests while pointed
 * at; with reduced motion it stays still and scrolls by hand.
 */
export function TestimonialsSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'content' })
  if (!testimonials.length) return null

  const copies = Math.ceil(MIN_CARDS / testimonials.length)
  // Two identical runs: when the first has left the screen, the loop restarts unseen.
  const runs = Array.from({ length: copies * 2 }, (_, i) => i)

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-s8 lg:py-s9">
      <SectionShell width="wide" as="div">
        <div ref={ref}>
          <FolioLabel mark data-reveal-item>
            Kind words
          </FolioLabel>
          <h2
            id="testimonials-heading"
            data-reveal-item
            className="mt-s4 font-display text-display-m leading-[1.15] font-medium tracking-[-0.015em] text-ink lg:text-display-l"
          >
            What clients say.
          </h2>
        </div>
      </SectionShell>

      <div className="marquee mt-s6 lg:mt-s7">
        <div
          className="marquee-track flex w-max"
          style={{ animationDuration: `${testimonials.length * copies * 9}s` }}
        >
          {runs.map((run) => (
            <ul
              key={run}
              aria-hidden={run > 0 || undefined}
              // The end padding equals the gap, so both runs are exactly the same width.
              className={`flex list-none gap-s4 p-0 pr-s4 lg:gap-s5 lg:pr-s5 ${run > 0 ? 'motion-reduce:hidden' : ''}`}
            >
              {testimonials.map((item, i) => (
                <Card key={i} item={item} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ item }: { item: Testimonial }) {
  return (
    <li className="w-[min(74vw,21rem)] shrink-0">
      <figure className="m-0 flex h-full flex-col rounded-[1.5rem] border border-line bg-bg-elevated p-s5 text-ink">
        <svg aria-hidden="true" viewBox="0 0 32 24" className="h-[1.125rem] w-s5 shrink-0 text-accent" fill="currentColor">
          <path d="M0 24V13.5C0 6 4.2 1.3 12 0l1.2 3.4C9 4.700 7 7 6.800 10.500H13V24zM18 24V13.500C18 6 22.200 1.300 30 0l1.200 3.400C27 4.700 25 7 24.800 10.500H31V24z" />
        </svg>
        <blockquote className="m-0 mt-s4 font-display text-[1.0625rem] leading-[1.45] text-pretty lg:text-[1.125rem]">
          <p>{item.quote}</p>
        </blockquote>
        <figcaption className="mt-auto pt-s5 font-sans">
          <span className="block border-t border-line pt-s3 text-body-sm font-medium">
            {item.name}
          </span>
          <span className="mt-s1 block text-caption text-ink-muted">{item.project}</span>
        </figcaption>
      </figure>
    </li>
  )
}
