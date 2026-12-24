import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { AppLink } from '../common/AppLink'
import { Magnetic } from '../common/Magnetic'
import { homeHero } from '../../data/home'
import { workImageSrc, workImageSrcSet } from '../../data/work'
import { motion } from '../../constants/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useReveal } from '../../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

export function HeroOpeningSection() {
  const rootRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLImageElement>(null)
  const continuationRef = useRef<HTMLImageElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const captionReveal = useReveal<HTMLDListElement>({ preset: 'gallery' })

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const opening = openingRef.current
    const continuation = continuationRef.current
    const copy = copyRef.current
    if (!root || !track || !opening || !continuation || !copy) return

    if (reduced) {
      gsap.set(opening, { opacity: 1, scale: 1 })
      gsap.set(continuation, { opacity: 0, scale: 1.04 })
      gsap.set(copy, { clearProps: 'transform,opacity' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.set(continuation, { opacity: 0, scale: 1.08 })
      gsap.set(opening, { scale: 1 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: motion.scrub.medium,
          invalidateOnRefresh: true,
        },
      })

      tl.to(
        opening,
        {
          scale: 1.08,
          opacity: 0,
          ease: motion.ease.scrub,
        },
        0,
      )
        .to(
          continuation,
          {
            opacity: 1,
            scale: 1,
            ease: motion.ease.scrub,
          },
          0.15,
        )
        .to(
          copy,
          {
            scale: 0.72,
            yPercent: -18,
            opacity: 0.92,
            transformOrigin: 'left bottom',
            ease: motion.ease.scrub,
          },
          0,
        )
    }, root)

    return () => ctx.revert()
  }, [reduced])

  const { opening: openingImage, continuation: continuationImage, facts } = homeHero

  return (
    <section id="hero" ref={rootRef} aria-labelledby="hero-heading">
      {/* The stage stays in view with CSS while the track scrolls, so it always fits the
          screen, including after a phone is turned. */}
      <div ref={trackRef} className="h-[240svh] motion-reduce:h-auto">
        <div className="sticky top-0 h-svh overflow-hidden bg-bg-inverse motion-reduce:relative">
          <img
            ref={openingRef}
            src={workImageSrc(openingImage)}
            srcSet={workImageSrcSet(openingImage)}
            sizes="100vw"
            alt={openingImage.alt}
            width={openingImage.width}
            height={openingImage.height}
            fetchPriority="high"
            decoding="async"
            className="img-cover absolute inset-0 object-[center_55%] will-change-transform"
          />
          <img
            ref={continuationRef}
            src={workImageSrc(continuationImage)}
            srcSet={workImageSrcSet(continuationImage)}
            sizes="100vw"
            alt={continuationImage.alt}
            width={continuationImage.width}
            height={continuationImage.height}
            fetchPriority="low"
            decoding="async"
            aria-hidden={reduced ? true : undefined}
            className="img-cover absolute inset-0 object-[center_45%] will-change-transform"
          />
          <div
            ref={copyRef}
            className="absolute right-0 bottom-0 left-0 border-t-4 border-accent bg-bg-elevated px-s5 py-s6 will-change-transform shadow-[0_-12px_48px_-12px_rgb(28_27_25/0.45)] md:right-auto md:px-s7 md:py-s7 short:py-s4 lg:pl-[max(var(--spacing-s8),calc(50%-45rem+var(--spacing-s8)))]"
          >
            <FolioLabel className="text-accent!">Interior design studio · Vashi, Navi Mumbai</FolioLabel>
            <h1
              id="hero-heading"
              className="mt-s3 max-w-[18ch] font-display text-display-l font-medium leading-[1.08] tracking-[-0.02em] text-ink lg:text-display-xl md:max-w-[32rem] lg:max-w-[38rem] short:mt-s2 short:max-w-none short:text-[1.625rem]"
            >
              Luxury interior design in Navi Mumbai.
            </h1>
            <p className="mt-s4 max-w-[48ch] short:mt-s2 font-sans text-body-sm leading-relaxed text-ink-muted">
              Interior designers for homes and commercial spaces in Mumbai and Navi Mumbai, from
              first concept to finished rooms. Thoughtfully designed, distinctly yours.
            </p>
            <div className="mt-s6 flex flex-col gap-s3 sm:flex-row sm:flex-wrap short:mt-s4 short:flex-row">
              <Magnetic className="w-full sm:w-auto">
                <AppLink
                  to="/work"
                  className="hero-cta group relative inline-flex min-h-14 w-full short:min-h-11 items-center justify-center gap-s3 overflow-hidden bg-ink px-s6 font-sans text-body font-medium text-bg transition-opacity duration-150 hover:opacity-90"
                >
                  Explore our work
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </AppLink>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <AppLink
                  to="/#contact"
                  className="inline-flex min-h-14 w-full short:min-h-11 items-center justify-center border border-ink px-s6 font-sans text-body font-medium text-ink transition-colors duration-200 hover:bg-ink hover:text-bg"
                >
                  Start a project
                </AppLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[90rem] px-s5 pt-s6 pb-s8 md:px-s7 lg:px-s8 lg:pt-s7 lg:pb-s9">
        <dl
          ref={captionReveal}
          className="grid grid-cols-2 gap-x-s4 gap-y-s5 sm:gap-x-s5 border-b border-line pb-s6 lg:grid-cols-4 lg:gap-x-s7"
        >
          {facts.map((fact) => (
            <div key={fact.label} data-reveal-item className="border-t border-line-strong pt-s4">
              <dt className="font-sans text-caption font-medium tracking-[0.08em] text-accent uppercase">
                {fact.label}
              </dt>
              <dd className="mt-s2 max-w-[26ch] font-display text-title max-[22.5rem]:text-[1.125rem] leading-snug text-ink">
                {fact.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
