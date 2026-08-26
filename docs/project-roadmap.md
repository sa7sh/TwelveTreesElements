# Project Roadmap — Twelve Trees Elements

## Purpose

Phased plan for delivering the website rebuild. Phases are sequential where noted; do not start UI-heavy phases until foundation and design tokens are ready.

## Table of contents

1. [Status legend](#status-legend)
2. [Phase 0 — Foundation](#phase-0--foundation)
3. [Phase 1 — Design system & content model](#phase-1--design-system--content-model)
4. [Phase 2 — Core pages & layout](#phase-2--core-pages--layout)
5. [Phase 3 — Motion & storytelling](#phase-3--motion--storytelling)
6. [Phase 4 — 3D evaluation (optional)](#phase-4--3d-evaluation-optional)
7. [Phase 5 — Polish, a11y, performance](#phase-5--polish-a11y-performance)
8. [Phase 6 — Launch](#phase-6--launch)
9. [Dependencies](#dependencies)
10. [Open decisions](#open-decisions)

---

## Status legend

| Status | Meaning |
|--------|---------|
| Done | Complete |
| In progress | Active |
| Next | Immediate upcoming work |
| Later | Planned, not started |
| Blocked | Waiting on a decision or dependency |

---

## Phase 0 — Foundation

**Status:** Done (engineering foundation)

- [x] Vite + React + TypeScript project
- [x] Tailwind CSS v4 via `@tailwindcss/vite`
- [x] Global stylesheet + token shell
- [x] Temporary Tailwind verification UI
- [ ] Layer-based folder structure (as agreed)
- [ ] Remove remaining Vite starter assets / README cruft
- [x] Project documentation set (this docs pass)

**Exit criteria:** Clean app shell, docs in place, no starter UI in the path to real pages.

---

## Phase 1 — Design system & content model

**Status:** Next

- [ ] Finalize brand tokens (color, type, spacing) in [`design-system.md`](./design-system.md)
- [ ] Apply tokens in `src/styles/index.css` / `@theme`
- [ ] Agree sitemap and page list
- [ ] Define content fields per page/section
- [ ] Optimize and organize production assets under `src/assets/`

**Exit criteria:** Tokens approved; sitemap signed off; assets pipeline clear.

---

## Phase 2 — Core pages & layout

**Status:** Later

- [ ] App shell / layout (header, footer) — after design approval
- [ ] Implement pages under `src/pages/` (**TODO:** final list)
- [ ] Build sections under `components/sections/`
- [ ] Wire routing when multi-page (**TODO:** router choice)
- [ ] Contact / conversion path

**TODO:** List exact v1 pages (e.g. Home, About, Projects, Materials, Contact).

**Exit criteria:** All v1 routes content-complete without relying on decorative motion.

---

## Phase 3 — Motion & storytelling

**Status:** Later

- [ ] Install GSAP only when first real motion task starts
- [ ] Implement approved entrance / scroll scenes per [`animation-guidelines.md`](./animation-guidelines.md)
- [ ] Reduced-motion fallbacks for every non-essential animation

**Exit criteria:** Motion locked to an approved storyboard; a11y motion checks pass.

---

## Phase 4 — 3D evaluation (optional)

**Status:** Later / maybe never

- [ ] Spike: does R3F beat high-quality 2D/video for the use case?
- [ ] Performance test on mid-range mobile
- [ ] ADR in [`decisions.md`](./decisions.md) — adopt or reject

**Exit criteria:** Explicit yes/no with evidence; no speculative R3F in the main bundle.

---

## Phase 5 — Polish, a11y, performance

**Status:** Later

- [ ] Accessibility audit (keyboard, contrast, semantics, names)
- [ ] Performance pass (LCP, CLS, JS weight)
- [ ] SEO basics (titles, meta, OG, sitemap) — **TODO:** requirements
- [ ] Cross-browser / responsive matrix per [`responsive-guidelines.md`](./responsive-guidelines.md)

---

## Phase 6 — Launch

**Status:** Later

- [ ] Hosting setup (**TODO**)
- [ ] Domain, HTTPS, redirects
- [ ] Analytics / consent (**TODO**)
- [ ] Launch checklist sign-off

---

## Dependencies

```text
Phase 0 Foundation
    → Phase 1 Design tokens + sitemap
        → Phase 2 Pages / layout
            → Phase 3 Motion
            → Phase 4 3D (optional, after or parallel spike)
                → Phase 5 Polish
                    → Phase 6 Launch
```

---

## Open decisions

- [ ] v1 page list and IA
- [ ] Hosting and CI/CD
- [ ] CMS vs. static content
- [ ] GSAP plugin set
- [ ] R3F in v1
