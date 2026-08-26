# Project Brief — Twelve Trees Elements

## Purpose

This document defines the product intent, scope, and non-negotiable constraints for the Twelve Trees Elements website rebuild. It is the source of truth for *why* we are building and *what* success looks like.

## Table of contents

1. [Overview](#overview)
2. [Goals](#goals)
3. [Non-goals](#non-goals)
4. [Audience](#audience)
5. [Brand & creative direction](#brand--creative-direction)
6. [Technical constraints](#technical-constraints)
7. [Quality principles](#quality-principles)
8. [Success criteria](#success-criteria)
9. [Open decisions](#open-decisions)
10. [Related documents](#related-documents)

---

## Overview

**Project:** Twelve Trees Elements website rebuild  
**Type:** Premium luxury interior design marketing site  
**Approach:** Original design (not a clone of any reference site)  
**Inspiration (tone only):** Apple’s product polish; Anima’s narrative, scroll-led storytelling  

The site should feel calm, intentional, and high-craft — communicating material quality, spatial sensibility, and trust without visual clutter.

---

## Goals

- Present Twelve Trees Elements as a premium interior / materials brand.
- Deliver a fast, accessible, mobile-first experience.
- Use motion and (optionally) 3D only where they improve understanding or emotion.
- Establish a maintainable React + TypeScript foundation for long-term iteration.
- Keep design and engineering decisions documented and reviewable.

---

## Non-goals

- Replicating Apple, Anima, or any third-party layout/visual system.
- Shipping animation or 3D for decoration alone.
- Building a full CMS, e-commerce platform, or customer portal in the initial rebuild (unless later scoped).
- Adding libraries without a clear performance and maintenance rationale.

---

## Audience

| Segment | Intent |
|---------|--------|
| Prospective clients | Evaluate craft, taste, and fit |
| Design partners / architects | Assess materials, process, credibility |
| Returning visitors | Find contact / project information quickly |

**TODO:** Confirm primary geography, languages, and conversion action (enquiry form, WhatsApp, phone, booking).

---

## Brand & creative direction

| Principle | Implication |
|-----------|-------------|
| Luxury through restraint | Fewer elements; stronger hierarchy |
| Material honesty | Photography and texture over gimmicks |
| Original design | No template aesthetics; no copycat composition |
| Storytelling | Sections guide attention in a clear narrative order |

**TODO:** Finalize brand voice, tagline, and primary messaging pillars.  
**TODO:** Define photography / asset direction and usage rights.

---

## Technical constraints

| Area | Decision |
|------|----------|
| UI | React + TypeScript |
| Bundler | Vite |
| Styling | Tailwind CSS v4 |
| Motion | GSAP preferred |
| 3D | React Three Fiber only if it provides meaningful value |
| Structure | Layer-based `src/` architecture (see roadmap / cursor rules) |

**TODO:** Confirm hosting target (e.g. Vercel, Netlify, custom).  
**TODO:** Confirm analytics, SEO, and consent requirements.

---

## Quality principles

1. **Performance-first** — Prefer fewer dependencies, optimized assets, and measured budgets.
2. **Mobile-first** — Design and implement from the smallest viewport upward.
3. **Accessibility-first** — Semantic HTML, keyboard support, contrast, reduced-motion respect.
4. **Minimal, elegant motion** — Purposeful transitions; never motion for its own sake.
5. **Maintainability** — Clear folders, documented decisions, no dead starter code in production paths.

---

## Success criteria

- Core pages load and feel responsive on mid-range mobile devices.
- Visual polish matches luxury positioning without sacrificing clarity.
- Motion enhances storytelling and respects `prefers-reduced-motion`.
- Lighthouse / accessibility checks pass agreed thresholds (**TODO:** set numeric targets).
- Codebase remains easy for a new engineer to navigate via `docs/`.

---

## Open decisions

- [ ] Final sitemap and page list
- [ ] Primary conversion path
- [ ] Whether R3F / WebGL is justified for v1
- [ ] Content ownership and update workflow
- [ ] Brand token values (colors, type, spacing) — see `design-system.md`

---

## Related documents

| Document | Role |
|----------|------|
| [`design-system.md`](./design-system.md) | Visual tokens and UI language |
| [`cursor-rules.md`](./cursor-rules.md) | Agent / contributor engineering rules |
| [`animation-guidelines.md`](./animation-guidelines.md) | Motion standards |
| [`responsive-guidelines.md`](./responsive-guidelines.md) | Breakpoints and layout rules |
| [`project-roadmap.md`](./project-roadmap.md) | Phased delivery plan |
| [`decisions.md`](./decisions.md) | Architecture Decision Records |
