/** Motion tokens from frozen design-system.md / MDS — seconds for GSAP. */
export const motion = {
  duration: {
    instant: 0.06,
    micro: 0.15,
    short: 0.24,
    medium: 0.48,
    narrative: 0.8,
    cinematic: 1.2,
  },
  stagger: {
    none: 0,
    tight: 0.05,
    editorial: 0.1,
    gallery: 0.14,
  },
  amp: {
    hair: 4,
    soft: 12,
    present: 20,
    stage: 24,
  },
  ease: {
    standard: 'power2.out',
    emphasize: 'power3.out',
    exit: 'power2.in',
    /** Scrubbed / scroll-linked progress (near-linear feel). */
    scrub: 'none',
  },
  /** ScrollTrigger scrub lag (seconds of catch-up), not boolean true. */
  scrub: {
    soft: 0.6,
    medium: 0.85,
    tight: 0.35,
  },
  /** Pin / cinematic scroll distances (viewport units as CSS strings). */
  pin: {
    hero: '140vh',
  },
  /** Differential parallax yPercent offsets (subtle depth, not drift). */
  parallax: {
    image: -6,
    text: 4,
  },
  /** Desktop micro-interaction bounds. */
  micro: {
    magneticMaxPx: 10,
    tiltMaxDeg: 5,
  },
} as const

export type RevealPreset = 'quiet' | 'content' | 'editorial' | 'gallery'

export const revealPresets: Record<
  RevealPreset,
  { y: number; duration: number; stagger: number; ease: string }
> = {
  quiet: {
    y: motion.amp.hair,
    duration: motion.duration.short,
    stagger: motion.stagger.editorial,
    ease: motion.ease.standard,
  },
  content: {
    y: motion.amp.soft,
    duration: motion.duration.medium,
    stagger: motion.stagger.editorial,
    ease: motion.ease.standard,
  },
  editorial: {
    y: motion.amp.soft,
    duration: motion.duration.medium,
    stagger: motion.stagger.editorial,
    ease: motion.ease.emphasize,
  },
  gallery: {
    y: motion.amp.present,
    duration: motion.duration.narrative,
    stagger: motion.stagger.gallery,
    ease: motion.ease.emphasize,
  },
}
