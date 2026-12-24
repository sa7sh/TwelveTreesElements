import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  motion,
  revealPresets,
  type RevealPreset,
} from '../constants/motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Path of a page that arrived as prerendered HTML. Its opening content is
 * already on screen, so hiding it just to fade it in again would only delay it.
 */
const prerenderedPath =
  typeof document !== 'undefined' && document.getElementById('root')?.hasChildNodes()
    ? window.location.pathname
    : null

type Options = {
  preset?: RevealPreset
  y?: number
  duration?: number
  stagger?: number
  delay?: number
  start?: string
  ease?: string
}

export function useReveal<T extends HTMLElement>(options: Options = {}) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const preset = options.preset ? revealPresets[options.preset] : null
  const y = options.y ?? preset?.y ?? motion.amp.soft
  const duration = options.duration ?? preset?.duration ?? motion.duration.medium
  const stagger = options.stagger ?? preset?.stagger ?? 0
  const delay = options.delay ?? 0
  const start = options.start ?? 'top 85%'
  const ease = options.ease ?? preset?.ease ?? motion.ease.standard

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      gsap.set(el.querySelectorAll('[data-reveal-item]'), {
        clearProps: 'all',
        opacity: 1,
        y: 0,
      })
      gsap.set(el, { clearProps: 'all', opacity: 1, y: 0 })
      return
    }

    if (
      window.location.pathname === prerenderedPath &&
      window.scrollY === 0 &&
      el.getBoundingClientRect().top < window.innerHeight * 0.85
    ) {
      return
    }

    const items = el.querySelectorAll<HTMLElement>('[data-reveal-item]')
    const targets = items.length > 0 ? items : el

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        duration,
        delay,
        stagger: stagger || 0,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [reduced, y, duration, stagger, delay, start, ease])

  return ref
}
