import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from '../constants/motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type Options = {
  /** Target yPercent at end of scrub range (subtle; from motion.parallax). */
  yPercent: number
  start?: string
  end?: string
  scrub?: number
}

/**
 * Subtle scrubbed yPercent offset for depth between image/text layers.
 * No-op under prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(options: Options) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const yPercent = options.yPercent
  const start = options.start ?? 'top bottom'
  const end = options.end ?? 'bottom top'
  const scrub = options.scrub ?? motion.scrub.soft

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -yPercent * 0.35 },
        {
          yPercent,
          ease: motion.ease.scrub,
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
            invalidateOnRefresh: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced, yPercent, start, end, scrub])

  return ref
}
