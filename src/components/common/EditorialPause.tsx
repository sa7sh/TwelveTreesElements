import { SectionShell } from '../layout/SectionShell'
import { useReveal } from '../../hooks/useReveal'

type Props = {
  quote: string
  attribution?: string
  className?: string
}

/** Compact editorial beat — fills air without cards or glass. */
export function EditorialPause({ quote, attribution, className = '' }: Props) {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })

  return (
    <SectionShell width="wide" className={`py-s7 lg:py-s8 ${className}`.trim()}>
      <div
        ref={ref}
        className="mx-auto flex max-w-[40rem] flex-col items-start gap-s5 lg:max-w-[44rem]"
      >
        <div
          data-reveal-item
          className="h-px w-10 bg-accent"
          aria-hidden
        />
        <blockquote
          data-reveal-item
          className="font-display text-display-m font-medium leading-[1.25] tracking-[-0.015em] text-ink lg:text-display-l"
        >
          {quote}
        </blockquote>
        {attribution ? (
          <p
            data-reveal-item
            className="font-sans text-caption tracking-[0.08em] text-ink-subtle uppercase"
          >
            {attribution}
          </p>
        ) : null}
      </div>
    </SectionShell>
  )
}
