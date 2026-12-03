import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useLocation } from 'react-router'
import { AppLink } from '../common/AppLink'
import { BrandLogo } from '../common/BrandLogo'
import { MOBILE_NAV, NAV, WORK_NAV } from '../../constants/site'

function Chevron({ open, className = '' }: { open: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`size-3 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M2.5 4.5L6 8l3.5-3.5" />
    </svg>
  )
}

function isWorkPath(pathname: string) {
  return pathname === '/work' || pathname.startsWith('/work/')
}

/**
 * Desktop "Work" disclosure. Click (or Enter/Space/ArrowDown) toggles; hover
 * opens as an enhancement on mouse devices. Closes on outside click, Escape,
 * focus leaving the menu and navigation. The panel stays in the DOM (hidden)
 * so its links are crawlable.
 */
function WorkMenu({ overOpening }: { overOpening: boolean }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)
  const openedByHover = useRef(false)
  const panelId = useId()
  const active = isWorkPath(pathname)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  function links() {
    return Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])
  }

  function focusItem(index: number) {
    const items = links()
    items[(index + items.length) % items.length]?.focus()
  }

  function close() {
    openedByHover.current = false
    setOpen(false)
  }

  function onButtonKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      requestAnimationFrame(() => focusItem(0))
    }
  }

  function onListKeyDown(e: ReactKeyboardEvent<HTMLUListElement>) {
    const items = links()
    const i = items.indexOf(document.activeElement as HTMLAnchorElement)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      focusItem(i + 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (i <= 0) buttonRef.current?.focus()
      else focusItem(i - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      focusItem(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      focusItem(items.length - 1)
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        window.clearTimeout(hoverTimer.current)
        if (!open) openedByHover.current = true
        setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || !openedByHover.current) return
        hoverTimer.current = window.setTimeout(close, 160)
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) close()
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        data-active={active || undefined}
        onClick={() => {
          // A hover-opened menu is pinned by the click instead of closing under the cursor.
          if (open && openedByHover.current) openedByHover.current = false
          else {
            openedByHover.current = false
            setOpen((v) => !v)
          }
        }}
        onKeyDown={onButtonKeyDown}
        className={`inline-flex min-h-11 items-center gap-1.5 font-sans text-body-sm transition-colors duration-150 ${
          overOpening
            ? 'text-white/75 hover:text-white aria-expanded:text-white data-active:text-white'
            : 'text-ink-muted hover:text-ink aria-expanded:text-ink data-active:text-ink'
        }`}
      >
        Work
        <Chevron open={open} />
      </button>

      <div
        id={panelId}
        data-open={open}
        className={`nav-dropdown absolute top-full left-1/2 z-[70] w-52 -translate-x-1/2 pt-s3 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <ul
          ref={listRef}
          onKeyDown={onListKeyDown}
          className="list-none border border-line/80 bg-bg-elevated px-s5 py-s3 shadow-[0_16px_36px_-24px_rgb(28_27_25/0.3)]"
        >
          {WORK_NAV.map((item) => (
            <li key={item.href}>
              <AppLink
                to={item.href}
                onClick={close}
                className="group flex min-h-10 items-center font-sans text-body-sm text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:text-ink aria-[current=page]:text-ink"
              >
                <span className="relative pb-0.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 group-hover:after:scale-x-100 group-aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none">
                  {item.label}
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Mobile menu: Work expands in place to reveal the three categories. */
function MobileWorkItem({ onNavigate }: { onNavigate: () => void }) {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useState(() => isWorkPath(pathname))
  const panelId = useId()

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((v) => !v)}
        className="flex min-h-11 w-full items-center justify-between font-display text-display-m text-ink"
      >
        Work
        <Chevron open={expanded} className="size-5 text-ink-muted" />
      </button>
      <ul
        id={panelId}
        hidden={!expanded}
        className="mt-s2 mb-s3 list-none border-l border-line-bronze p-0 pl-s5"
      >
        {WORK_NAV.map((item) => (
          <li key={item.href}>
            <AppLink
              to={item.href}
              onClick={onNavigate}
              className="flex min-h-11 items-center font-sans text-body text-ink-muted aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:underline-offset-4"
            >
              {item.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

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
        {pathname === '/' ? (
          // Frosted glass over the hero photo. Same box as the hero stage so the
          // glass never tints the cream page margins. Fades out once scrolled.
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="mx-auto h-full max-w-[100rem] px-s5 md:px-s7 lg:px-s8">
              <div
                className={`h-full border-b border-white/15 bg-[rgb(28_27_25/0.2)] backdrop-blur-[14px] backdrop-saturate-150 transition-opacity duration-300 motion-reduce:transition-none ${
                  overOpening ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        ) : null}
        <div
          className={`relative mx-auto flex max-w-[90rem] items-center justify-between py-s3 ${
            // Home: inset an extra 1–1.5rem so content sits inside the glass panel.
            pathname === '/'
              ? 'px-[2.5rem] md:px-[4.25rem] lg:px-[5.5rem]'
              : 'px-s5 md:px-s7 lg:px-s8'
          }`}
        >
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
            {NAV.map((item) =>
              item.label === 'Work' ? (
                <WorkMenu key={item.href} overOpening={overOpening} />
              ) : (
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
              ),
            )}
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
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg px-s5 pb-28 pt-24 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <nav className="flex flex-col gap-2">
            {NAV.map((item) =>
              item.label === 'Work' ? (
                <MobileWorkItem key={item.href} onNavigate={() => setOpen(false)} />
              ) : (
                <AppLink
                  key={item.href}
                  to={item.href}
                  className="min-h-11 font-display text-display-m text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </AppLink>
              ),
            )}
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
