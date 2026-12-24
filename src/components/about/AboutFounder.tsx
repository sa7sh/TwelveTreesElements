import { aboutFounder } from '../../data/about'
import { useReveal } from '../../hooks/useReveal'

/** The founder's note: a framed photograph with the quote beside it. */
export function AboutFounder() {
  const ref = useReveal<HTMLElement>({ preset: 'editorial' })
  const { image, label, lead, text } = aboutFounder

  return (
    <section aria-labelledby="founder-note" className="bg-bg">
      <div className="mx-auto max-w-[90rem] px-s5 py-s8 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-s7 md:px-s7 lg:gap-s9 lg:px-s8 lg:py-s9">
        <div className="aspect-[8/11] overflow-hidden rounded-[2.5rem] md:w-full md:max-w-[31rem] md:justify-self-end">
          <img
            src={`/images/about/${image.name}-800.webp`}
            srcSet={`/images/about/${image.name}-560.webp 560w, /images/about/${image.name}-800.webp 800w`}
            sizes="(min-width: 1280px) 496px, (min-width: 768px) 40vw, 100vw"
            alt={image.alt}
            width={800}
            height={1100}
            loading="lazy"
            decoding="async"
            className="img-cover"
          />
        </div>
        <figure
          ref={ref}
          className="m-0 mt-s7 max-w-[44rem] md:mt-0"
        >
          <h2
            id="founder-note"
            data-reveal-item
            className="flex items-center gap-s4 font-sans text-caption font-medium tracking-[0.18em] text-accent uppercase"
          >
            <span aria-hidden="true" className="h-px w-s7 bg-accent" />
            {label}
          </h2>
          <blockquote className="m-0 mt-s5 font-display text-ink">
            <p
              data-reveal-item
              className="text-[1.5rem] leading-[1.35] tracking-[-0.01em] text-pretty lg:text-[2rem]"
            >
              “{lead}
            </p>
            <p
              data-reveal-item
              className="mt-s5 text-[1.125rem] leading-[1.55] text-pretty text-ink-muted lg:text-[1.375rem]"
            >
              {text}”
            </p>
          </blockquote>
        </figure>
      </div>
    </section>
  )
}
