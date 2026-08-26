# Twelve Trees Elements — Project Status

**Last updated:** 2026-08-05  
**Workspace:** `C:\Users\4DiN\Desktop\twelve-trees-3d`  
**Product:** Premium marketing site for Twelve Trees Elements Pvt. Ltd. (luxury interiors, Mumbai / Navi Mumbai)

---

## 1. One-line status

**Editorial layout + curated photography are shipped. Cinematic scroll / Anima-level immersion is not.**  
The site currently reads as a strong brochure; the intended “walk through rooms” motion experience is still Phase 3 work.

---

## 2. What this project is

| Item | Detail |
|------|--------|
| **Brand** | Twelve Trees Elements Pvt. Ltd. |
| **Site type** | Luxury interior design marketing site (original design, not a WP clone) |
| **Tone inspiration** | Apple polish + Anima narrative scroll (tone only — not a visual clone) |
| **Old site** | WordPress — content/reference only |
| **Primary conversion** | Contact (phone / email / form UI); form backend deferred |
| **Theme** | Light only — warm stone `#F3EFE8`, ink `#1C1B19`, bronze `#6E5A3E` |
| **Type** | Newsreader (display) + Figtree (UI/body) |

### Contact (live in code)

- **Phone:** `9326623746`
- **Email:** `twelvetreeselements@gmail.com`
- **Address:** M13, 1st floor, APMC Market 2, Phase 2, Sector 19, Turbhe, Vashi, Navi Mumbai

---

## 3. Stack (as built)

| Layer | Choice |
|-------|--------|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styles | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Routing | `react-router` (`BrowserRouter`) |
| Motion | GSAP 3 + ScrollTrigger |
| 3D | **Not installed** — ADR-005: R3F only if spike proves value |

**Not in deps:** Three.js, R3F, Lenis, Framer Motion, CMS, form backend.

---

## 4. Architecture decisions (ADRs)

| ID | Decision | Status |
|----|----------|--------|
| ADR-001 | React + TS + Vite + Tailwind | Accepted |
| ADR-002 | Tailwind v4 via Vite plugin | Accepted |
| ADR-003 | Layer-based `src/` structure | Accepted |
| ADR-004 | GSAP for non-trivial motion | Accepted |
| ADR-005 | No R3F by default | Accepted |
| ADR-006 | Routes: `/` + `/work`; Services/About/Contact = home hashes | Accepted |

Source: `docs/decisions.md`

---

## 5. Routes & IA (v1)

| Route | Page | Status |
|-------|------|--------|
| `/` | Homepage — project-led scroll narrative | **Shipped** |
| `/work` | Selected work exhibition (3 plates) | **Shipped (v1)** |
| `*` | Redirect → `/` | Shipped |
| `/#services` | Services chapter on Home | Shipped |
| `/#philosophy` | About / philosophy | Shipped |
| `/#contact` | Contact chapter | Shipped |

**Not in v1:** `/work/:slug` case studies, separate About/Services/Contact pages, CMS.

---

## 6. Homepage chapter order (live)

Implemented in `src/pages/HomePage.tsx`:

1. **HeroOpeningSection** — full-bleed hero + signature project continuation  
2. **PhilosophyPauseSection** — philosophy + materials image  
3. **ResidentialFeatureSection** — residential project chapter  
4. **CraftMaterialsSection** — craft / materials narrative  
5. **CommercialFeatureSection** — commercial project chapter  
6. **ProcessNarrativeSection** — Concept → Design → Development  
7. **ServicesEditorialSection** — four services  
8. **WhyTwelveTreesSection** — Craft · Fit · Clarity  
9. **ClosingChapterSection** — contact / close  

Shared chrome: `SiteChrome` (header + mobile bottom nav), `AppLayout`.

---

## 7. Progress by workstream

### Done

| Workstream | Notes |
|------------|-------|
| Foundation | Vite/React/TS/Tailwind, tokens in CSS |
| Design system (visual) | Light theme, type, spacing tokens applied |
| Homepage structure | Full editorial chapter spine |
| Routing + chrome | `/`, `/work`, hash scroll, logo, mobile nav |
| Work index v1 | Three exhibits A→B→C via `ProjectExhibit` |
| Photography curation | Exact + near-dupe cleanup; library ~109 files left |
| Image optimization | 9 WebP slots in `project-assets/optimized/` + `src/assets/photography/` |
| Image wiring | Homepage + `/work` use curated WebP + alt text |
| Performance basics | Hero `fetchPriority="high"`; others `loading="lazy"` |
| A11y baseline | `prefers-reduced-motion` respected in `useReveal` |
| Build health | Last known: `npm run build` + `npm run lint` passing after photo wiring |

### Partial / thin

| Workstream | Reality |
|------------|---------|
| **Motion / storytelling** | Mostly fade-up `useReveal` (`once: true`). No Lenis, no pinned scrub scenes, no scroll progress, no cinematic pin/scale. Feels “plain” vs Anima. |
| **Process section** | Some ScrollTrigger in older `ProcessSection`; homepage uses narrative variant — not Anima-level journey. |
| **Docs vs code** | Large frozen art/experience/HF doc set; roadmap checkboxes outdated vs shipped UI. |
| **Legacy components** | Older sections still in repo (`HeroSection`, `PhilosophySection`, `FeaturedProjectsSection`, etc.) — not all used by current `HomePage`. |

### Not started / deferred

| Item | Notes |
|------|-------|
| Cinematic scroll (Anima-class) | Explicit next desire from stakeholders |
| Video plates | Offered by client; not integrated |
| React Three Fiber / WebGL | Deferred per ADR-005 |
| Contact form backend | Client-side UI only (Formspree/etc. later) |
| Case-study pages | Out of v1 |
| Hosting / analytics / CMS | Pending ADRs |
| Docs cleanup | ~35+ root docs + 6 superpowers files; many obsolete after build |

---

## 8. Photography inventory

### Source
- `project-assets/photography/` — client drop (deduped; ~109 remaining after cleanup)

### Optimized (site use)
Path: `project-assets/optimized/` (mirrored for Vite under `src/assets/photography/`)

| Asset | Slot |
|-------|------|
| `hero-opening.webp` | Homepage hero / signature opening |
| `signature-continuation.webp` | Signature continuation |
| `residential.webp` | Homepage residential chapter |
| `commercial.webp` | Homepage commercial chapter |
| `materials.webp` | Philosophy / materials |
| `craft.webp` | Craft section |
| `work-signature.webp` | `/work` plate A |
| `work-commercial.webp` | `/work` plate B |
| `work-residential.webp` | `/work` plate C |

Data wiring: `src/data/projects.ts`, `src/data/home.ts`.

---

## 9. Featured projects (content model)

| ID | Role | Chapter | Title (placeholder naming) | Category |
|----|------|---------|----------------------------|----------|
| a | A | signature | Sea-facing apartment · Palm Beach Road | Residential |
| b | B | commercial | Workspace, BKC | Commercial |
| c | C | residential | Courtyard home · Navi Mumbai | Residential |

Titles/locations are editorial placeholders aligned to studio positioning — not full case-study CMS.

---

## 10. Motion: intended vs actual

| Intended (docs / brief) | Actual (code) |
|-------------------------|---------------|
| Cinematic, editorial scroll | Soft entrance fades |
| “Moving through a calm interior” | Section fade-up on enter |
| Optional meaningful 3D | No 3D |
| Anima-like narrative journey | Layout narrative yes; scroll theater no |

**Primary motion hook:** `src/hooks/useReveal.ts` — GSAP from opacity/y, ScrollTrigger `once: true`.

**Stakeholder feedback (2026-08-05):** Site feels plain; wants [Anima](https://anima.peachworlds.com/)-level immersive scroll; can supply videos; frustrated with planning volume vs execution on motion.

---

## 11. Documentation landscape (problem)

Roughly **~35 markdown files** under `docs/` plus **6** under `docs/superpowers/` (not counting `node_modules`).

Pattern that bloated process: each section often got **art direction → experience design → hi-fi UI**, then more specs/plans.

### Keep (recommended)
- `docs/decisions.md`
- `docs/design-system.md`
- `docs/motion-design-system.md` (or replace with short live motion note)
- `docs/project-brief.md` (trim)
- This status file (`docs/PROJECT-STATUS.md`)

### Safe to delete / archive
- All `experience-design-*.md`
- All `hifi-ui-*.md`
- Most `*-art-direction.md` (already implemented)
- `docs/superpowers/plans/*`
- Optionally archive `docs/superpowers/specs/*`
- Stale `project-roadmap.md` (checkboxes don’t match reality)

**Agreed direction:** stop multi-file plan packs; brief → build → ship.

---

## 12. Key source map

```
src/
  App.tsx                 # routes
  pages/HomePage.tsx      # homepage spine
  pages/WorkPage.tsx      # /work
  data/projects.ts        # featured projects + images
  data/home.ts            # services, process, why, image alts
  constants/site.ts       # brand, nav, contact
  constants/motion.ts     # motion tokens / reveal presets
  hooks/useReveal.ts      # main scroll reveal
  hooks/useHashScroll.ts  # /#anchor behavior
  components/
    layout/               # AppLayout, SiteChrome, SectionShell
    sections/             # homepage chapters
    projects/             # ProjectChapter, ProjectExhibit
    common/               # BrandLogo, FolioLabel, links
  assets/photography/     # WebP imports for site
project-assets/
  photography/            # client originals (deduped)
  optimized/              # curated WebP + README + manifest
docs/                     # large planning corpus (needs cull)
```

---

## 13. Roadmap reality (vs `project-roadmap.md`)

| Phase (roadmap label) | Honest status |
|-----------------------|---------------|
| 0 Foundation | **Done** |
| 1 Design system & content | **Mostly done** (tokens live; content still static TS) |
| 2 Core pages & layout | **Done for v1** (`/` + `/work`) |
| 3 Motion & storytelling | **Barely started** — this is the gap |
| 4 3D evaluation | **Not started** (correctly deferred) |
| 5 Polish / a11y / perf | **Partial** |
| 6 Launch | **Not started** (hosting TBD) |

---

## 14. Immediate next priorities (execution-first)

1. **Cull obsolete docs** (no new mega-plans).  
2. **Cinematic scroll v1** (no Three.js required first):
   - Smooth scroll (e.g. Lenis)
   - Pinned/scrubbed hero + signature plate
   - Deeper image motion while section is active
3. **Integrate client videos** where stills feel dead (hero / signature / craft).  
4. **Contact backend** when ready (Formspree or similar).  
5. **R3F spike only if** video + scroll cinema still aren’t enough (update ADR-005).

---

## 15. How to run

```bash
cd C:\Users\4DiN\Desktop\twelve-trees-3d
npm install
npm run dev      # local preview
npm run build    # production build
npm run lint     # ESLint
```

---

## 16. Success criteria (from brief) — scorecard

| Criterion | Status |
|-----------|--------|
| Premium brand presentation | Partial — layout yes, immersion no |
| Fast / accessible / mobile-first | Partial — structure yes; motion/perf still to harden |
| Motion only where meaningful | Currently under-animated vs intent |
| Maintainable React foundation | Yes |
| Documented decisions | Yes — but over-documented on UI sections |

---

## 17. Open decisions

- Hosting provider + SPA fallback  
- Form backend  
- Whether to revise motion laws toward Anima-class scroll theater  
- Video asset pipeline / hosting (local vs CDN)  
- Whether any WebGL moment is justified  
- Docs archive policy  
- Real project titles/locations vs placeholders  

---

*End of status report.*
