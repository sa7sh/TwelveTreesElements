import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { AppLink } from '../common/AppLink'
import { BrandLogo } from '../common/BrandLogo'
import { MOBILE_NAV, NAV } from '../../constants/site'

export function SkipLink() {
  return (
    <a href="#main" className="skip-link sr-only">
      Skip to content
    </a>
  )
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overOpening = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`${pathname === '/' ? 'fixed inset-x-0' : 'sticky'} top-0 z-[60] transition-colors duration-300 ${
          overOpening
            ? 'bg-transparent'
            : 'border-b border-line/70 bg-bg/95 shadow-soft backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-s5 py-s3 md:px-s7 lg:px-s8">
          <AppLink
            to="/"
            end
            aria-label="Twelve Trees Elements — Home"
            className="shrink-0 opacity-90 transition-opacity duration-150 hover:opacity-100"
            onClick={() => setOpen(false)}
          >
            <BrandLogo
              priority
              className={`h-auto w-24 transition-[filter] duration-300 md:w-28 ${
                overOpening ? 'brightness-0 invert' : ''
              }`}
            />
          </AppLink>
          <nav className="hidden items-center gap-s5 md:flex lg:gap-s6" aria-label="Primary">
            {NAV.map((item) => (
              <AppLink
                key={item.href}
                to={item.href}
                className={`font-sans text-body-sm transition-colors duration-150 ${
                  overOpening
                    ? 'text-white/75 hover:text-white aria-[current=page]:text-white'
                    : 'text-ink-muted hover:text-ink aria-[current=page]:text-ink'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
          <button
            type="button"
            className={`min-h-11 min-w-11 font-sans text-body-sm transition-colors duration-150 md:hidden ${
              overOpening ? 'text-white/85 hover:text-white' : 'text-ink'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col bg-bg px-s5 pb-28 pt-20 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <nav className="flex flex-col gap-2">
            {NAV.map((item) => (
              <AppLink
                key={item.href}
                to={item.href}
                className="min-h-11 font-display text-display-m text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  )
}

export function MobileBottomNav() {
  const { pathname } = useLocation()
  const [pastOpening, setPastOpening] = useState(false)

  useEffect(() => {
    const onViewportChange = () =>
      setPastOpening(window.scrollY >= window.innerHeight * 0.75)

    onViewportChange()
    window.addEventListener('scroll', onViewportChange, { passive: true })
    window.addEventListener('resize', onViewportChange)
    return () => {
      window.removeEventListener('scroll', onViewportChange)
      window.removeEventListener('resize', onViewportChange)
    }
  }, [])

  const hiddenOverOpening = pathname === '/' && !pastOpening

  if (hiddenOverOpening) return null

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
      aria-label="Mobile"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {MOBILE_NAV.map((item) => (
          <li key={item.href}>
            <AppLink
              to={item.href}
              end={item.href === '/'}
              className="flex min-h-14 items-center justify-center font-sans text-caption font-medium text-ink-muted aria-[current=page]:text-ink"
            >
              {item.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
