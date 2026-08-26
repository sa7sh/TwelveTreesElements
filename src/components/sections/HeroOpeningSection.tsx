import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { featuredProjects } from '../../data/projects'
import { motion } from '../../constants/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useReveal } from '../../hooks/useReveal'

gsap.registerPlugin(ScrollTrigger)

const signatureProject =
  featuredProjects.find((project) => project.chapter === 'signature') ??
  featuredProjects[0]

export function HeroOpeningSection() {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLImageElement>(null)
  const continuationRef = useRef<HTMLImageElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const captionReveal = useReveal<HTMLDivElement>({ preset: 'gallery' })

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

  return (
    <section id="hero" ref={rootRef} aria-labelledby="hero-heading">
      <div className="mx-auto w-full max-w-[100rem] px-s5 md:px-s7 lg:px-s8">
        <div
          ref={stageRef}
          className="relative min-h-[calc(100svh-2rem)] overflow-hidden bg-bg-inverse"
        >
          <img
            ref={openingRef}
            src={signatureProject.homepageImages.opening.src}
            alt={signatureProject.homepageImages.opening.alt}
            width={2200}
            height={1238}
            fetchPriority="high"
            decoding="async"
            className="img-cover absolute inset-0 object-[center_45%] will-change-transform"
          />
          <img
            ref={continuationRef}
            src={signatureProject.homepageImages.continuation.src}
            alt={signatureProject.homepageImages.continuation.alt}
            width={2000}
            height={1125}
            decoding="async"
            aria-hidden={reduced ? true : undefined}
            className="img-cover absolute inset-0 object-[center_40%] will-change-transform"
          />
          <div
            ref={copyRef}
            className="absolute right-0 bottom-0 left-0 bg-bg/95 px-s5 py-s6 will-change-transform md:right-auto md:max-w-[38rem] md:px-s7 md:py-s7 lg:max-w-[43rem]"
          >
            <FolioLabel>Twelve Trees Elements</FolioLabel>
            <h1
              id="hero-heading"
              className="mt-s3 max-w-[18ch] font-display text-display-l font-medium leading-[1.08] tracking-[-0.02em] text-ink lg:text-display-xl"
            >
              Timeless spaces, shaped with quiet precision.
            </h1>
            <p className="mt-s4 max-w-[46ch] font-sans text-body-sm leading-relaxed text-ink-muted">
              Residential and commercial interiors composed through honest
              materials, thoughtful detail, and exacting craft.
            </p>
            <div className="mt-s5">
              <TextLink href="#signature-project">Enter the project</TextLink>
            </div>
          </div>
        </div>
      </div>

      <div
        id="signature-project"
        className="mx-auto w-full max-w-[90rem] px-s5 pt-s6 pb-s10 md:px-s7 lg:px-s8 lg:pt-s8 lg:pb-s11"
      >
        <div ref={captionReveal} className="max-w-[36rem]">
          <div data-reveal-item>
            <FolioLabel>{signatureProject.category}</FolioLabel>
            <h2 className="mt-s2 font-display text-display-m font-medium leading-[1.12] tracking-[-0.015em] text-ink lg:text-display-l">
              {signatureProject.title}
            </h2>
            <p className="mt-s2 font-sans text-body-sm text-ink-subtle">
              {signatureProject.location}
            </p>
            <div className="mt-s5">
              <TextLink href="/work">View project</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
