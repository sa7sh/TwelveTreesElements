# Twelve Trees Elements — Website Structure

**Last updated:** 2026-08-05  
**Scope:** Live information architecture, page composition, source layout, and data/motion wiring  
**Related:** [`PROJECT-STATUS.md`](./PROJECT-STATUS.md) · [`decisions.md`](./decisions.md)

---

## 1. Product shape

A **two-route SPA**: homepage as a long-form project-led publication; `/work` as a selected-work exhibition. Services, About, and Contact are **home hash anchors**, not separate pages (ADR-006).

```
Browser
  └─ App (BrowserRouter)
       └─ AppLayout
            ├─ ScrollToTop
            ├─ SkipLink → #main
            ├─ SiteHeader (fixed on Home, sticky on Work)
            ├─ <Outlet />  → HomePage | WorkPage
            ├─ FooterSection
            └─ MobileBottomNav (md:hidden)
```

---

## 2. Routes

| Path | Page | Purpose |
|------|------|---------|
| `/` | `HomePage` | Full narrative scroll (hero → contact) |
| `/work` | `WorkPage` | Three featured project plates |
| `*` | Redirect → `/` | Catch-all |

### Cross-links (nav)

| Label | Target |
|-------|--------|
| Work | `/work` |
| Services | `/#services` |
| About | `/#philosophy` |
| Contact | `/#contact` |
| Home (mobile) | `/` |

Hash targets are scrolled via `useHashScroll` (Lenis-aware when smooth scroll is active).

---

## 3. Shared chrome

| Piece | File | Behavior |
|-------|------|----------|
| Skip link | `SiteChrome.tsx` | Jump to `#main` |
| Header | `SiteChrome.tsx` | Logo + desktop `NAV`; mobile menu overlay |
| Mobile bottom nav | `SiteChrome.tsx` | Home / Work / Services / Contact |
| Footer | `FooterSection.tsx` | Nav repeats + contact + legal |
| Layout shell | `AppLayout.tsx` | Wraps all routes; starts Lenis |

**Home-specific header:** Over the opening hero (near top of scroll, menu closed), header is transparent with inverted logo; after scroll it becomes solid stone with border.

---

## 4. Homepage spine (top → bottom)

Implemented in `src/pages/HomePage.tsx`.

| # | Section component | DOM `id` | Role |
|---|-------------------|----------|------|
| 1 | `HeroOpeningSection` | `hero` + `signature-project` | Pinned cinematic opening → signature caption |
| 2 | `PhilosophyPauseSection` | `philosophy` | Studio belief + materials plate |
| 3 | `ResidentialFeatureSection` | `residential-project` | Residential project chapter |
| 4 | `CraftMaterialsSection` | `craft` | Material / making essay + craft plate |
| 5 | `CommercialFeatureSection` | `commercial-project` | Commercial project chapter |
| 6 | `ProcessNarrativeSection` | `process` | How a project unfolds (5 beats) |
| 7 | `ServicesEditorialSection` | `services` | Four service offerings |
| 8 | `WhyTwelveTreesSection` | `why-twelve-trees` | Craft · Fit · Clarity |
| 9 | `ClosingChapterSection` | `contact` | Invitation + enquiry form |

### Narrative intent

```
Enter (hero / signature)
  → Pause (philosophy)
  → Live (residential)
  → Make (craft)
  → Work (commercial)
  → Method (process)
  → Offer (services)
  → Trust (why)
  → Act (contact)
```

---

## 5. Homepage sections in detail

### 5.1 Hero + signature (`HeroOpeningSection`)

- **Opening plate:** full-bleed image (`homepageImages.opening`)
- **Pinned scroll (~140vh):** opening scales/fades; continuation image crossfades in; title block scales toward corner
- **After pin:** `#signature-project` caption only (title, location, “View project”) — image already shown in pin
- **Motion:** ScrollTrigger pin + scrub; reduced-motion → static opening, no pin

### 5.2 Philosophy (`PhilosophyPauseSection`)

- Centered folio + headline + deck
- Scrubbed clip-path image (`images.philosophyDetail` / materials WebP)

### 5.3 Residential (`ResidentialFeatureSection`)

- Section intro (“Featured residence”)
- `ProjectChapter` layout `residential` + `homepageChapterImages.residential`
- Image scrub reveal + parallax vs text column

### 5.4 Craft (`CraftMaterialsSection`)

- Image | copy split (12-col on large screens)
- Scrub reveal + differential parallax on text

### 5.5 Commercial (`CommercialFeatureSection`)

- Elevated background band
- `ProjectChapter` layout `commercial` + `homepageChapterImages.commercial`

### 5.6 Process (`ProcessNarrativeSection`)

Five beats (not the older 3-step `processSteps` list):

1. Listening  
2. Shaping  
3. Refining  
4. Making  
5. Delivering  

Scrubbed opacity activation + SVG vertical spine stroke-draw (desktop).

### 5.7 Services (`ServicesEditorialSection`)

Four services from `data/home.ts` → `services`:

| Index | Editorial title | Full title |
|-------|-----------------|------------|
| 01 | Complete interiors | Turnkey Design & Execution |
| 02 | Interior direction | Interior Consultancy |
| 03 | Bespoke furniture | Custom Furniture |
| 04 | Focused spaces | Partial / Room-scale |

### 5.8 Why Twelve Trees (`WhyTwelveTreesSection`)

Three pillars from `whyChoose`: **Craft · Fit · Clarity**.

### 5.9 Closing / contact (`ClosingChapterSection`)

- Invitation headline
- Client-side form (name, email, phone, message) — **no backend yet**
- Phone / email links from `SITE`
- Magnetic primary submit on fine pointer

---

## 6. Work page structure

`src/pages/WorkPage.tsx`

```
main#main
  └─ SectionShell
       ├─ Intro (folio, h1, deck)
       ├─ Gallery
       │    ├─ ProjectExhibit A (signature)
       │    ├─ ProjectExhibit B (commercial)
       │    └─ ProjectExhibit C (residential)
       └─ CTA → /#contact
```

Plates use `featuredProjects[].image` (work-specific WebPs) with desktop tilt; first plate `priority` eager-load.

**Not in v1:** `/work/:slug`, filters, case-study pages.

---

## 7. Featured projects model

Source: `src/data/projects.ts`

| ID | Role | Chapter | Title | Used on Home | Used on `/work` |
|----|------|---------|-------|--------------|-----------------|
| `a` | A | signature | Sea-facing apartment | Hero pin + caption | Plate A |
| `b` | B | commercial | Workspace, BKC | Commercial chapter | Plate B |
| `c` | C | residential | Courtyard home | Residential chapter | Plate C |

Image slots:

| Token | File (approx.) | Use |
|-------|----------------|-----|
| `projectAOpening` | `hero-opening.webp` | Hero pin start |
| `projectAContinuation` | `signature-continuation.webp` | Hero pin end |
| `projectA` | `work-signature.webp` | `/work` A |
| `projectB` | `work-commercial.webp` | `/work` B |
| `commercial` | `commercial.webp` | Home commercial chapter |
| `projectC` | `work-residential.webp` | `/work` C |
| `residential` | `residential.webp` | Home residential chapter |
| (home) | `materials.webp` | Philosophy |
| (home) | `craft.webp` | Craft |

---

## 8. Source tree (application)

```
src/
├── App.tsx                 # Routes
├── main.tsx                # React root
├── styles/index.css        # Tailwind + tokens + Lenis CSS
├── vite-env.d.ts
├── assets/
│   ├── brand-logo.png
│   └── photography/        # WebP imports for Vite
├── constants/
│   ├── site.ts             # Brand, contact, NAV, MOBILE_NAV
│   └── motion.ts           # Duration, scrub, pin, parallax, micro
├── data/
│   ├── home.ts             # Services, processSteps, whyChoose, image alts
│   └── projects.ts         # featuredProjects + image map
├── hooks/
│   ├── useSmoothScroll.ts  # Lenis ↔ GSAP ticker
│   ├── useHashScroll.ts    # /#anchor with Lenis
│   ├── useReveal.ts        # One-shot fade entrances
│   ├── useScrollScrub.ts   # Scrubbed transforms
│   ├── useParallax.ts      # Subtle yPercent depth
│   ├── useFinePointer.ts   # (hover:hover) and (pointer:fine)
│   └── usePrefersReducedMotion.ts
├── pages/
│   ├── HomePage.tsx
│   └── WorkPage.tsx
└── components/
    ├── layout/
    │   ├── AppLayout.tsx
    │   ├── SiteChrome.tsx      # Header, mobile nav, skip
    │   └── SectionShell.tsx    # Width/padding wrapper
    ├── common/
    │   ├── AppLink.tsx
    │   ├── BrandLogo.tsx
    │   ├── FolioLabel.tsx
    │   ├── TextLink.tsx
    │   ├── Magnetic.tsx
    │   ├── TiltMedia.tsx
    │   └── ScrubRevealImage.tsx
    ├── projects/
    │   ├── ProjectChapter.tsx  # Home chapter layouts
    │   └── ProjectExhibit.tsx  # /work plates
    ├── ui/
    │   ├── ButtonPrimary.tsx
    │   └── FormField.tsx
    └── sections/               # Page chapters (+ legacy unused)
```

### Legacy sections (not mounted on current `HomePage`)

Still in repo but superseded by editorial variants:

- `HeroSection`, `PhilosophySection`, `FeaturedProjectsSection`
- `ServicesSection`, `ProcessSection`, `WhyChooseSection`, `ContactSection`

Prefer the `*Opening` / `*Editorial` / `*Narrative` / `Closing*` names for live work.

---

## 9. Layout primitives

| Component | Responsibility |
|-----------|----------------|
| `SectionShell` | Max-width (`wide` / etc.), horizontal padding, optional `as` element |
| `FolioLabel` | Small uppercase/editorial kicker |
| `ProjectChapter` | Layouts: `cinematic` \| `residential` \| `commercial` |
| `ProjectExhibit` | Full-bleed work index plate + title/meta |
| `ScrubRevealImage` | Clip-path curtain + optional parallax + tilt wrapper |

---

## 10. Motion architecture (structural)

| Layer | Mechanism | Where |
|-------|-----------|--------|
| Smooth scroll | Lenis + `gsap.ticker` | `AppLayout` |
| One-shot entrance | `useReveal` + `data-reveal-item` | Copy blocks, `/work` intro |
| Scrubbed image | `ScrubRevealImage` | Philosophy, craft, project plates |
| Pin sequence | ScrollTrigger `pin` | Hero |
| Parallax | `useParallax` / plate yPercent | Image vs text |
| Process scrub | Timeline + SVG dash | Process beats |
| Desktop polish | `Magnetic`, `TiltMedia` | CTAs, plates |

All scrub/pin/micro paths respect `prefers-reduced-motion`.

---

## 11. Assets on disk

```
project-assets/
├── photography/     # Client originals (deduped library)
└── optimized/       # Curated WebP + README + manifest
src/assets/
├── brand-logo.png
└── photography/     # Same WebPs imported by the app
```

---

## 12. Visual system (structure-relevant)

Defined in `src/styles/index.css` `@theme`:

| Token role | Example |
|------------|---------|
| Background | `--color-bg` `#F3EFE8` |
| Ink | `--color-ink` `#1C1B19` |
| Accent / bronze | `--color-accent` `#6E5A3E` |
| Display font | Newsreader |
| UI font | Figtree |
| Spacing | `--spacing-s1` … `s11` |

Light theme only.

---

## 13. Contact & conversion structure

- **Primary CTA surface:** `#contact` on Home (`ClosingChapterSection`)
- **Secondary:** “View project” → `/work`; Work page → `/#contact`
- **Direct:** `tel:` / `mailto:` from `SITE` in footer and contact column
- **Form:** client-validated only; success UI local — backend deferred

---

## 14. Out of structure (v1)

- Separate About / Services / Contact pages  
- Project case-study routes  
- CMS  
- 3D / R3F (ADR-005)  
- Form API  

---

## 15. Quick orientation map

```mermaid
flowchart TB
  subgraph chrome [AppLayout]
    H[SiteHeader]
    O[Outlet]
    F[Footer]
    M[MobileBottomNav]
  end

  O --> Home
  O --> Work

  subgraph Home [HomePage]
    Hero[hero + signature-project]
    Phil[philosophy]
    Res[residential-project]
    Craft[craft]
    Com[commercial-project]
    Proc[process]
    Svc[services]
    Why[why-twelve-trees]
    Cta[contact]
    Hero --> Phil --> Res --> Craft --> Com --> Proc --> Svc --> Why --> Cta
  end

  subgraph Work [WorkPage]
    A[Exhibit A]
    B[Exhibit B]
    C[Exhibit C]
  end

  H -->|/#services| Svc
  H -->|/#philosophy| Phil
  H -->|/#contact| Cta
  H -->|/work| Work
```

---

*End of website structure document.*
