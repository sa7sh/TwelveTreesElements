import { useRef, type MouseEvent, type ReactNode } from 'react'
import gsap from 'gsap'
import { motion } from '../../constants/motion'
import { useFinePointer } from '../../hooks/useFinePointer'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Desktop-only perspective tilt toward the cursor (≤ ~6deg).
 * Touch / reduced-motion: static children.
 */
export function TiltMedia({
  children,
  className = '',
  maxTilt = motion.micro.tiltMaxDeg,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (!enabled) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(el, {
      rotateY: px * maxTilt * 2,
      rotateX: -py * maxTilt * 2,
      transformPerspective: 900,
      duration: motion.duration.micro,
      ease: motion.ease.standard,
      overwrite: 'auto',
    })
  }

  function onLeave() {
    if (!enabled) return
    const el = ref.current
    if (!el) return
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: motion.duration.short,
      ease: motion.ease.emphasize,
      overwrite: 'auto',
    })
  }

  return (
    <div
      ref={ref}
      className={`will-change-transform [transform-style:preserve-3d] ${className}`.trim()}
      onMouseMove={enabled ? onMove : undefined}
      onMouseLeave={enabled ? onLeave : undefined}
    >
      {children}
    </div>
  )
}
