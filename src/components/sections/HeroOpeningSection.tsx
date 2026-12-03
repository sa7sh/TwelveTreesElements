import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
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
  const stageRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLImageElement>(null)
  const continuationRef = useRef<HTMLImageElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const captionReveal = useReveal<HTMLDListElement>({ preset: 'gallery' })

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const opening = openingRef.current
    const continuation = continuationRef.current
    const copy = copyRef.current
    if (!root || !stage || !opening || !continuation || !copy) return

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
          trigger: stage,
          start: 'top top',
          end: `+=${motion.pin.hero}`,
          pin: true,
          scrub: motion.scrub.medium,
          anticipatePin: 1,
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
            xPercent: -8,
            opacity: 0.92,
            transformOrigin: 'left bottom',
            ease: motion.ease.scrub,
          },
          0,
        )
    }, root)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('orientationchange', onResize)
    window.visualViewport?.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('orientationchange', onResize)
      window.visualViewport?.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [reduced])

  const { opening: openingImage, continuation: continuationImage, facts } = homeHero

  return (
    <section id="hero" ref={rootRef} aria-labelledby="hero-heading">
      <div className="mx-auto w-full max-w-[100rem] px-s5 md:px-s7 lg:px-s8">
        <div
          ref={stageRef}
          className="relative min-h-[calc(100svh-2rem)] overflow-hidden bg-bg-inverse"
        >
          <img
            ref={openingRef}
            src={workImageSrc(openingImage)}
            srcSet={workImageSrcSet(openingImage)}
            sizes="(min-width: 1600px) 1536px, 100vw"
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
            sizes="(min-width: 1600px) 1536px, 100vw"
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
            className="absolute right-0 bottom-0 left-0 bg-bg/95 px-s5 py-s6 will-change-transform md:right-auto md:max-w-[38rem] md:px-s7 md:py-s7 lg:max-w-[44rem]"
          >
            <FolioLabel>Interior design studio · Mumbai &amp; Navi Mumbai</FolioLabel>
            <h1
              id="hero-heading"
              className="mt-s3 max-w-[18ch] font-display text-display-l font-medium leading-[1.08] tracking-[-0.02em] text-ink lg:text-display-xl"
            >
              Thoughtfully designed spaces, distinctly yours.
            </h1>
            <p className="mt-s4 max-w-[48ch] font-sans text-body-sm leading-relaxed text-ink-muted">
              Residential and commercial interiors, designed and built with
              care.
            </p>
            <div className="mt-s5 flex flex-wrap items-center gap-x-s6 gap-y-s3">
              <Magnetic>
                <AppLink
                  to="/work"
                  className="inline-flex min-h-11 items-center justify-center bg-ink px-6 py-3 font-sans text-body-sm font-medium text-bg transition-opacity duration-150 hover:opacity-90"
                >
                  Explore our work
                </AppLink>
              </Magnetic>
              <TextLink href="#contact">Start a project</TextLink>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[90rem] px-s5 pt-s6 pb-s8 md:px-s7 lg:px-s8 lg:pt-s7 lg:pb-s9">
        <dl
          ref={captionReveal}
          className="grid grid-cols-2 gap-x-s5 gap-y-s5 border-b border-line pb-s6 lg:grid-cols-4 lg:gap-x-s7"
        >
          {facts.map((fact) => (
            <div key={fact.label} data-reveal-item className="border-t border-line-strong pt-s4">
              <dt className="font-sans text-caption font-medium tracking-[0.08em] text-accent uppercase">
                {fact.label}
              </dt>
              <dd className="mt-s2 max-w-[26ch] font-display text-title leading-snug text-ink">
                {fact.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
