import { getLenis } from '../hooks/useSmoothScroll'
import { motion } from '../constants/motion'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function headerOffset() {
  const header = document.querySelector('header')
  if (!header) return 0
  return -(header.getBoundingClientRect().height + 12)
}

export function hashIdFromTo(to: string) {
  const hash = to.split('#')[1]
  return hash ? decodeURIComponent(hash) : ''
}

export function scrollToHashId(id: string) {
  const el = document.getElementById(id)
  if (!el) return false

  const reduced = prefersReducedMotion()
  const lenis = getLenis()
  const offset = headerOffset()

  if (lenis) {
    // The page may have just changed: measure it, or the scroll stops at the old page's end.
    lenis.resize()
    lenis.scrollTo(el, {
      offset,
      duration: reduced ? 0 : motion.duration.narrative,
      immediate: reduced,
    })
    return true
  }

  el.style.scrollMarginTop = `${Math.abs(offset)}px`
  el.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  })
  return true
}

/** Retry until the target exists and Lenis is ready (first load / Work → Home). */
export function queueScrollToHash(id: string) {
  let cancelled = false
  let done = false
  const timers: number[] = []
  const delays = [0, 50, 120, 300, 600, 1200]

  const attempt = (fallback: boolean) => {
    if (cancelled || done) return
    const el = document.getElementById(id)
    if (!el) return

    const reduced = prefersReducedMotion()
    const lenis = getLenis()
    if (!reduced && !lenis && !fallback) return

    scrollToHashId(id)
    done = true
  }

  delays.forEach((ms, index) => {
    timers.push(
      window.setTimeout(() => attempt(index === delays.length - 1), ms),
    )
  })

  return () => {
    cancelled = true
    timers.forEach((timer) => window.clearTimeout(timer))
  }
}
