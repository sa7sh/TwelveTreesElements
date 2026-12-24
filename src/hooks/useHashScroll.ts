import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { queueScrollToHash } from '../lib/scrollToHash'

/** Scroll to `#hash` after navigation, including from another page. */
export function useHashScroll() {
  const { pathname, hash } = useLocation()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.replace(/^#/, ''))
    if (!id) return
    return queueScrollToHash(id)
  }, [pathname, hash, reduced])
}
