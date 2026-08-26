# Architecture Decisions — Twelve Trees Elements

## Purpose

Architecture Decision Records (ADRs) for significant technical and product-engineering choices. New decisions append below; do not silently reverse a decision without a new ADR.

## Table of contents

1. [How to use this file](#how-to-use-this-file)
2. [Decision log](#decision-log)
3. [ADR-001 — Stack](#adr-001--stack)
4. [ADR-002 — Tailwind CSS v4 via Vite plugin](#adr-002--tailwind-css-v4-via-vite-plugin)
5. [ADR-003 — Layer-based source structure](#adr-003--layer-based-source-structure)
6. [ADR-004 — Motion preference (GSAP)](#adr-004--motion-preference-gsap)
7. [ADR-005 — React Three Fiber policy](#adr-005--react-three-fiber-policy)
8. [ADR-006 — v1 routing & sitemap](#adr-006--v1-routing--sitemap)
9. [Proposed / pending](#proposed--pending)

---

## How to use this file

For each decision:

1. Add an ADR with context, options, decision, and consequences.
2. Link related docs (`project-brief.md`, roadmap, etc.).
3. Mark status: **Accepted**, **Proposed**, **Superseded**, or **Rejected**.

---

## Decision log

| ID | Title | Status | Date |
|----|-------|--------|------|
| ADR-001 | Stack | Accepted | 2026-07-28 |
| ADR-002 | Tailwind CSS v4 via Vite plugin | Accepted | 2026-07-28 |
| ADR-003 | Layer-based source structure | Accepted | 2026-07-28 |
| ADR-004 | Motion preference (GSAP) | Accepted | 2026-07-28 |
| ADR-005 | React Three Fiber policy | Accepted | 2026-07-28 |
| ADR-006 | v1 routing & sitemap | Accepted | 2026-07-28 |

---

## ADR-001 — Stack

**Status:** Accepted  
**Date:** 2026-07-28

### Context

Need a modern, maintainable front-end stack for a premium marketing site with room for motion and optional 3D.

### Decision

Use **React + TypeScript + Vite + Tailwind CSS v4 + ESLint**.

### Consequences

- Strong ecosystem and Vite DX.
- Type safety for growing component surface.
- Tailwind v4 CSS-first workflow (no mandatory `tailwind.config`).

---

## ADR-002 — Tailwind CSS v4 via Vite plugin

**Status:** Accepted  
**Date:** 2026-07-28

### Context

Tailwind v4 supports Vite integration through `@tailwindcss/vite` or PostCSS.

### Options considered

1. `@tailwindcss/vite` plugin (chosen)
2. PostCSS + `@tailwindcss/postcss`
3. CDN (rejected — not production-ready)

### Decision

Use **`@tailwindcss/vite`**, global CSS at `src/styles/index.css` with `@import "tailwindcss";`, no `tailwind.config` file unless a future ADR requires it.

### Consequences

- Fewer config files; aligns with installed dependencies.
- Token shell and `@theme` extensions live in CSS.

---

## ADR-003 — Layer-based source structure

**Status:** Accepted  
**Date:** 2026-07-28

### Context

Need a scalable folder layout without premature feature modules.

### Decision

Adopt the agreed **layer-based** `src/` tree (`components/*`, `layouts`, `pages`, `hooks`, `lib`, `utils`, `constants`, `data`, `services`, `styles`, `types`, `assets/*`).

### Consequences

- Clear homes for new code.
- Avoid deep nesting and placeholder component files until real UI work starts.

---

## ADR-004 — Motion preference (GSAP)

**Status:** Accepted  
**Date:** 2026-07-28

### Context

Site inspiration includes refined storytelling and polish; motion must stay minimal and elegant.

### Decision

Prefer **GSAP** for non-trivial animation. Use CSS/Tailwind only for simple micro-interactions. Install GSAP when the first real motion task begins — not before.

### Consequences

- Consistent timeline control and scroll plugins when needed.
- Dependency weight deferred until justified.
- Must implement `prefers-reduced-motion` paths (see `animation-guidelines.md`).

---

## ADR-005 — React Three Fiber policy

**Status:** Accepted  
**Date:** 2026-07-28

### Context

Project name and assets may suggest 3D, but luxury sites often succeed with photography and 2D motion at lower cost.

### Decision

Use **React Three Fiber only if it provides meaningful value**, proven by a spike and recorded here. Default is **no R3F** in the critical path.

### Consequences

- Prevents decorative WebGL and mobile performance risk.
- Any adoption requires performance evidence and an ADR update.

---

## ADR-006 — v1 routing & sitemap

**Status:** Accepted  
**Date:** 2026-07-28  
**Spec:** [`docs/superpowers/specs/2026-07-28-routing-v1-ia-design.md`](./superpowers/specs/2026-07-28-routing-v1-ia-design.md)

### Context

Homepage is complete as a single scroll narrative. CTAs and chrome need real multipage navigation before the Work index is fully designed. Router library and exact v1 sitemap were previously pending.

### Options

1. Minimal multipage: `/` + `/work`; About/Services/Contact remain Home anchors  
2. Full nav as separate pages  
3. Home + Work only with reduced chrome off-Home  

### Decision

- **Library:** `react-router` with `BrowserRouter` (Vite SPA).  
- **Sitemap v1:** `/` (Home), `/work` (stub until Work HF), catch-all → `/`.  
- **Cross-page links:** Services `/#services`, About `/#philosophy`, Contact `/#contact`.  
- **Shared chrome layout** for header + mobile bottom nav.  
- **Work this phase:** monographic stub only — no fake project grid.

### Consequences

- Unlocks `/work` CTAs without blocking on Work art direction.  
- Requires SPA host fallback to `index.html` at deploy time.  
- Full Work page and optional `/work/:slug` come later under new specs.

---

## Proposed / pending

| Topic | Status | Notes |
|-------|--------|-------|
| Hosting provider | **TODO** | Document SPA fallback when chosen |
| CMS vs. static content | **TODO** | |
| Path aliases (`@/`) | **TODO** | |
| Analytics & consent | **TODO** | |
| Brand token values | **TODO** | See `design-system.md` (tokens largely frozen in CSS) |
| Full Work index HF | **Accepted (v1)** | Spec: `docs/superpowers/specs/2026-07-28-work-index-design.md` |
| Separate Contact/About/Services pages | Deferred | Not in v1 |

When one of the above is decided, promote it to a full ADR section and update the decision log.
