import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from '../constants/motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type ScrubVars = gsap.TweenVars

type Options = {
  from: ScrubVars
  to: ScrubVars
  start?: string
  end?: string
  scrub?: number
  trigger?: HTMLElement | null
}

/**
 * Bind an element's transform/opacity/clip-path to scroll via scrubbed GSAP.
 * Falls back to the `to` end-state instantly when reduced motion is preferred.
 */
export function useScrollScrub<T extends HTMLElement>(options: Options) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const start = options.start ?? 'top 85%'
  const end = options.end ?? 'top 35%'
  const scrub = options.scrub ?? motion.scrub.soft
  const trigger = options.trigger
  const from = options.from
  const to = options.to

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      gsap.set(el, { ...to })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(el, from, {
        ...to,
        ease: motion.ease.scrub,
        scrollTrigger: {
          trigger: trigger ?? el,
          start,
          end,
          scrub,
          invalidateOnRefresh: true,
        },
      })
    }, el)

    return () => ctx.revert()
    // from/to are expected to be stable literals from call sites
    // eslint-disable-next-line react-hooks/exhaustive-deps -- scrub config objects
  }, [reduced, start, end, scrub, trigger])

  return ref
}
