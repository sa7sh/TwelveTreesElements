import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance: Lenis | null = null

/** Active Lenis instance, or null when reduced-motion / unmounted. */
export function getLenis() {
  return lenisInstance
}

/**
 * Smooth scroll via Lenis, driven by GSAP's ticker (not Lenis RAF)
 * so ScrollTrigger stays in sync. Skipped when prefers-reduced-motion.
 */
export function useSmoothScroll() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      lenisInstance = null
      return
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.1,
      smoothWheel: true,
    })

    lenisInstance = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      if (lenisInstance === lenis) lenisInstance = null
      ScrollTrigger.refresh()
    }
  }, [reduced])
}
