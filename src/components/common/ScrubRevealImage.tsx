import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from '../../constants/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { TiltMedia } from './TiltMedia'

gsap.registerPlugin(ScrollTrigger)

type Props = {
  src: string
  /** Optional responsive sources (e.g. portfolio WebP variants). */
  srcSet?: string
  sizes?: string
  alt: string
  width: number
  height: number
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  plateClassName?: string
  /** Subtle scrubbed yPercent on the plate (depth). Default true. */
  parallax?: boolean
}

const CLIP_HIDDEN = 'inset(0 0 100% 0)'
const CLIP_SHOWN = 'inset(0 0 0% 0)'

/**
 * Image plate with a scrubbed curtain reveal (clip-path lifts from bottom).
 * Reduced motion: shows final state immediately.
 */
export function ScrubRevealImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  plateClassName = '',
  parallax = true,
}: Props) {
  const plateRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const plate = plateRef.current
    const img = imgRef.current
    if (!plate || !img) return

    if (reduced) {
      gsap.set(img, { clipPath: CLIP_SHOWN, scale: 1 })
      gsap.set(plate, { yPercent: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { clipPath: CLIP_HIDDEN, scale: 1.06 },
        {
          clipPath: CLIP_SHOWN,
          scale: 1,
          ease: motion.ease.scrub,
          scrollTrigger: {
            trigger: plate,
            start: 'top 88%',
            end: 'top 42%',
            scrub: motion.scrub.soft,
            invalidateOnRefresh: true,
          },
        },
      )

      if (parallax) {
        gsap.fromTo(
          plate,
          { yPercent: -motion.parallax.image * 0.35 },
          {
            yPercent: motion.parallax.image,
            ease: motion.ease.scrub,
            scrollTrigger: {
              trigger: plate,
              start: 'top bottom',
              end: 'bottom top',
              scrub: motion.scrub.soft,
              invalidateOnRefresh: true,
            },
          },
        )
      }
    }, plate)

    return () => ctx.revert()
  }, [reduced, src, parallax])

  return (
    <div
      ref={plateRef}
      className={`overflow-hidden will-change-transform ${plateClassName} ${className}`.trim()}
    >
      <TiltMedia className="h-full w-full">
        <img
          ref={imgRef}
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          className={`img-cover will-change-transform ${imgClassName}`.trim()}
          style={{ clipPath: reduced ? CLIP_SHOWN : CLIP_HIDDEN }}
        />
      </TiltMedia>
    </div>
  )
}
