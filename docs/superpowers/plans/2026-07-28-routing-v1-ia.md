# Routing v1 IA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire `react-router` with shared chrome so `/` and `/work` work, Home hash anchors resolve from anywhere, and Work CTAs stop using in-page-only links.

**Architecture:** `BrowserRouter` → `AppLayout` (SkipLink, header, outlet, footer, mobile nav) → `HomePage` / `WorkPage`. NAV constants hold real paths and `/#…` hashes. `useHashScroll` runs on Home when `location.hash` is set.

**Tech Stack:** React 19 · Vite · `react-router` (v7) · existing FolioLabel / SectionShell / TextLink tokens

## Global Constraints

- Spec: `docs/superpowers/specs/2026-07-28-routing-v1-ia-design.md`
- Routes only: `/`, `/work`, `*` → `/`
- Cross-nav: Services `/#services`, About `/#philosophy`, Contact `/#contact`, Work `/work`
- Work stub: no project grid / fake cards
- No animated route transitions
- No new test framework this phase — verify with `npm run build` (+ manual route checks)
- Do not commit unless user requests

---

### Task 1: Install react-router + update site NAV

**Files:**
- Modify: `package.json` (via npm)
- Modify: `src/constants/site.ts`
- Create: `src/constants/nav.ts` (optional — keep in `site.ts` if simpler)

**Interfaces:**
- Produces: `NAV` items with `href: '/work' | '/#services' | '/#philosophy' | '/#contact'`
- Produces: `MOBILE_NAV` with Home `/`, Work `/work`, Services `/#services`, Contact `/#contact`

- [ ] **Step 1: Install dependency**

```bash
npm install react-router
```

Expected: `react-router` listed under `dependencies` in `package.json`.

- [ ] **Step 2: Update `src/constants/site.ts`**

```ts
export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#philosophy' },
  { label: 'Contact', href: '/#contact' },
] as const

export const MOBILE_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
] as const
```

- [ ] **Step 3: Verify install**

Run: `npm ls react-router`
Expected: installed version printed without errors.

---

### Task 2: Hash scroll hook + SmartLink helper

**Files:**
- Create: `src/hooks/useHashScroll.ts`
- Create: `src/components/common/AppLink.tsx`

**Interfaces:**
- Produces: `useHashScroll(): void` — call once in `HomePage`
- Produces: `AppLink` — uses `Link` for paths without hash; native/`Link` to `/${hash}` for `/#id` pattern; supports `className`, `onClick`, `aria-current`

- [ ] **Step 1: Create `useHashScroll`**

```ts
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useHashScroll() {
  const { pathname, hash } = useLocation()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (pathname !== '/' || !hash) return
    const id = hash.replace(/^#/, '')
    const el = document.getElementById(id)
    if (!el) return
    const frame = window.requestAnimationFrame(() => {
      el.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash, reduced])
}
```

- [ ] **Step 2: Create `AppLink`**

For `to` starting with `/#`, render `<Link to={to}>` (React Router supports hash on location). For `/work` and `/`, use `Link`. Pass through className and onClick.

- [ ] **Step 3: Typecheck**

Run: `npx tsc -b --pretty false`
Expected: no errors in new files (full project may still fail until later tasks).

---

### Task 3: AppLayout + WorkPage stub + HomePage slim

**Files:**
- Create: `src/components/layout/AppLayout.tsx`
- Create: `src/pages/WorkPage.tsx`
- Modify: `src/pages/HomePage.tsx`

**Interfaces:**
- Produces: `AppLayout` with `<Outlet />` between header and footer
- Consumes: SiteChrome pieces, FooterSection
- HomePage: sections only + `useHashScroll()`; no chrome
- WorkPage: FolioLabel Work · h1 Selected interiors · one sentence · TextLinks

- [ ] **Step 1: Write AppLayout**

```tsx
import { Outlet } from 'react-router'
import { FooterSection } from '../sections/FooterSection'
import { MobileBottomNav, SiteHeader, SkipLink } from './SiteChrome'

export function AppLayout() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <Outlet />
      <FooterSection />
      <MobileBottomNav />
    </>
  )
}
```

- [ ] **Step 2: Slim HomePage** — remove SkipLink/SiteHeader/Footer/MobileBottomNav; wrap sections in `<main id="main">`; call `useHashScroll()`.

- [ ] **Step 3: WorkPage stub** — SectionShell, FolioLabel, heading, body, links to `/` and `/#featured-projects`; `main id="main"`; `pt-s10 pb-nav-safe`.

---

### Task 4: Wire App routes + update SiteChrome + CTAs

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/layout/SiteChrome.tsx`
- Modify: `src/components/common/TextLink.tsx` (optional Router-aware)
- Modify: `src/components/sections/HeroSection.tsx`
- Modify: `src/components/sections/PhilosophySection.tsx`
- Modify: `src/components/sections/FeaturedProjectsSection.tsx`
- Modify: `src/components/sections/FooterSection.tsx`

- [ ] **Step 1: App.tsx routes**

```tsx
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
```

- [ ] **Step 2: SiteChrome** — wordmark `Link to="/"` with `aria-current` when pathname `=== '/'`; NAV via AppLink; close menu on navigate; MOBILE_NAV; Work `aria-current` when `/work`.

- [ ] **Step 3: CTAs** — Hero, Philosophy, Featured “View all work” → `/work` via TextLink or AppLink.

- [ ] **Step 4: Footer NAV** — same AppLink pattern; keep tel/mailto as `<a>`.

- [ ] **Step 5: TextLink** — if `href` starts with `/`, use `Link` from react-router; else native `<a>`.

---

### Task 5: Build verify + mark acceptance

**Files:** none new

- [ ] **Step 1: Build**

```bash
npm run build
```

Expected: `tsc -b && vite build` succeeds.

- [ ] **Step 2: Manual checklist (dev server)**

- `/` loads homepage  
- `/work` shows stub only  
- `/unknown` redirects to `/`  
- Header Work → `/work`  
- From `/work`, About → scrolls to philosophy on `/`  
- Hero CTA → `/work`  

- [ ] **Step 3: Update spec status line** to “Implemented” in the design doc header (optional).

---

## Self-review

| Spec item | Task |
|-----------|------|
| `/` + `/work` + catch-all | Task 4 |
| Shared chrome | Task 3 |
| Hash cross-links | Task 1 + 2 + 4 |
| Hash scroll | Task 2 + 3 |
| Work stub limits | Task 3 |
| CTAs → `/work` | Task 4 |
| Build passes | Task 5 |
| ADR-006 already written | done earlier |
