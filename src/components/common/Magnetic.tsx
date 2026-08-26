import {
  useRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import gsap from 'gsap'
import { motion } from '../../constants/motion'
import { useFinePointer } from '../../hooks/useFinePointer'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  strength?: number
}

/**
 * Desktop-only magnetic pull toward the cursor. No-op on touch / reduced motion.
 */
export function Magnetic({
  children,
  className = '',
  strength = motion.micro.magneticMaxPx,
  ...rest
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
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    const dist = Math.hypot(x, y)
    const radius = Math.max(rect.width, rect.height) * 0.9
    if (dist > radius) {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: motion.duration.micro,
        ease: motion.ease.standard,
        overwrite: 'auto',
      })
      return
    }
    const t = 1 - dist / radius
    gsap.to(el, {
      x: (x / rect.width) * strength * t * 2,
      y: (y / rect.height) * strength * t * 2,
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
      x: 0,
      y: 0,
      duration: motion.duration.short,
      ease: motion.ease.emphasize,
      overwrite: 'auto',
    })
  }

  return (
    <div
      ref={ref}
      className={`inline-flex will-change-transform ${className}`.trim()}
      onMouseMove={enabled ? onMove : undefined}
      onMouseLeave={enabled ? onLeave : undefined}
      {...rest}
    >
      {children}
    </div>
  )
}
