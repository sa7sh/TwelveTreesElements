import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { FooterSection } from '../sections/FooterSection'
import { FloatingActions } from './FloatingActions'
import { MobileBottomNav, SiteHeader, SkipLink } from './SiteChrome'
import { getLenis, useSmoothScroll } from '../../hooks/useSmoothScroll'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { applySeo, getRouteSeo } from '../../lib/seo'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (hash) return

    const lenis = getLenis()
    if (lenis && !reduced) {
      lenis.scrollTo(0, { immediate: true })
      return
    }

    window.scrollTo(0, 0)
  }, [pathname, hash, reduced])

  return null
}

/** Keeps title, meta, canonical and JSON-LD in sync on client navigation. */
function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    applySeo(getRouteSeo(pathname))
  }, [pathname])

  return null
}

export function AppLayout() {
  useSmoothScroll()

  return (
    <>
      <ScrollToTop />
      <RouteSeo />
      <SkipLink />
      <SiteHeader />
      <Outlet />
      <FooterSection />
      <FloatingActions />
      <MobileBottomNav />
    </>
  )
}
