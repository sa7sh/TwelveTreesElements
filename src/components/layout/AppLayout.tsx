import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { FooterSection } from '../sections/FooterSection'
import { MobileBottomNav, SiteHeader, SkipLink } from './SiteChrome'
import { getLenis, useSmoothScroll } from '../../hooks/useSmoothScroll'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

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

export function AppLayout() {
  useSmoothScroll()

  return (
    <>
      <ScrollToTop />
      <SkipLink />
      <SiteHeader />
      <Outlet />
      <FooterSection />
      <MobileBottomNav />
    </>
  )
}
