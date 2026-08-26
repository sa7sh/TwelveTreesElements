import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { motion } from '../../constants/motion'
import { images } from '../../data/home'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const photo = root.querySelector('[data-hero-photo]')
    const folio = root.querySelector('[data-hero-folio]')
    const heading = root.querySelector('[data-hero-heading]')
    const deck = root.querySelector('[data-hero-deck]')
    const cta = root.querySelector('[data-hero-cta]')

    if (reduced) {
      gsap.set([photo, folio, heading, deck, cta], {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        scale: 1,
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photo,
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: motion.duration.cinematic,
          ease: motion.ease.emphasize,
        },
      )
      gsap.from([folio, heading], {
        opacity: 0,
        y: motion.amp.soft,
        duration: motion.duration.medium,
        stagger: motion.stagger.editorial,
        delay: 0.35,
        ease: motion.ease.emphasize,
      })
      gsap.from(deck, {
        opacity: 0,
        y: motion.amp.soft,
        duration: motion.duration.medium,
        delay: 0.55,
        ease: motion.ease.standard,
      })
      gsap.from(cta, {
        opacity: 0,
        y: motion.amp.hair,
        duration: motion.duration.short,
        delay: 0.72,
        ease: motion.ease.standard,
      })
    }, root)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto min-h-svh w-full max-w-[90rem] px-s5 md:px-s7 lg:px-s8"
    >
      <div className="flex min-h-[calc(100svh-4.5rem)] flex-col lg:grid lg:grid-cols-12">
        <div className="relative h-[min(58vh,28rem)] overflow-hidden md:h-auto md:min-h-[55vh] md:max-h-[65vh] lg:col-span-8 lg:max-h-none lg:min-h-full xl:col-span-9">
          <img
            data-hero-photo
            src={images.hero}
            alt="Open-plan living and dining interior with sculptural wood pillars, emerald dining chairs, and warm bronze pendant lights"
            width={1600}
            height={2000}
            fetchPriority="high"
            decoding="async"
            className="img-cover absolute inset-0 lg:static lg:h-full"
          />
        </div>

        <div className="flex flex-col border-t border-line bg-bg px-s5 pt-s6 pb-nav-safe md:px-s7 md:py-s7 lg:col-span-4 lg:border-t-0 lg:border-l lg:p-s6 lg:pb-s6 xl:col-span-3 xl:px-s7 xl:py-s8">
          <FolioLabel data-hero-folio>Twelve Trees Elements</FolioLabel>
          <h1
            id="hero-heading"
            data-hero-heading
            className="mt-s4 max-w-[28ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink xl:text-display-xl xl:leading-[1.08] xl:tracking-[-0.02em]"
          >
            Rooms composed
            <br />
            with quiet precision.
          </h1>
          <p
            data-hero-deck
            className="mt-s5 max-w-[40ch] font-sans text-body-sm leading-normal text-ink-muted"
          >
            Luxury residential &amp; commercial interiors in Mumbai &amp; Navi
            Mumbai.
          </p>
          <div data-hero-cta className="mt-s6">
            <TextLink href="/work">View selected work</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}
