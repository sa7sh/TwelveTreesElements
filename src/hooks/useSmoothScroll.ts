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

  // Scroll-linked animations remember where they start. Measure again whenever the page
  // changes height (late fonts, images, filters), or they play before they are reached.
  useEffect(() => {
    let height = document.body.offsetHeight
    let timer: number | undefined
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return
      height = document.body.offsetHeight
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (reduced) {
      lenisInstance = null
      return
    }

    const lenis = new Lenis({
      autoRaf: false,
      // Share of the remaining distance covered per frame: soft, but it stops when the wheel does.
      lerp: 0.18,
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
