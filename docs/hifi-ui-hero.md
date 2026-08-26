# Phase 4 — High-Fidelity UI: Hero

**Status:** Approved and frozen (Phase 4.1)  
**Depends on:** Experience Design Hero (3.1 frozen) · Design System (Phase 1) · Components (Phase 2)  
**Goal:** Spec precise enough to implement in React without redesign.  
**Out of scope:** JSX · other sections · real CMS wiring  

**Locked:** Diptych grid lg 8/4 · xl 9/3 · stack md/base · tokens · motion · placeholder copy.
---

## Table of contents

1. [Implementation tree](#1-implementation-tree)
2. [Surface & color](#2-surface--color)
3. [Desktop HF (`lg` / `xl`)](#3-desktop-hf-lg--xl)
4. [Tablet HF (`md`)](#4-tablet-hf-md)
5. [Mobile HF (`base`)](#5-mobile-hf-base)
6. [Typography specs](#6-typography-specs)
7. [Component instance specs](#7-component-instance-specs)
8. [Motion specs](#8-motion-specs)
9. [Assets](#9-assets)
10. [Placeholder copy](#10-placeholder-copy)
11. [Acceptance criteria](#11-acceptance-criteria)
12. [Approval gate](#12-approval-gate)

---

## 1. Implementation tree

```text
<main>
  C27 SkipLink → #main
  C01 SiteHeader (variant by breakpoint)
  <section id="hero" aria-labelledby="hero-heading">
    C16 HeroDiptych
      .photoPlate (img)
      C21 Hairline (gutter / stack rule)
      .typePage
        C08 FolioLabel
        C10 DisplayBlock (id=hero-heading)
        C11 BodyBlock (deck)
        C06 TextLink (CTA)
  </section>
  C02 MobileBottomNav (viewport chrome; not inside section DOM required)
</main>
```

Semantic: one `h1` in DisplayBlock for homepage.

---

## 2. Surface & color

| Element | Token | Value |
|---------|-------|-------|
| Page / type page bg | `--color-bg` | `#F3EFE8` |
| Type page optional wash | `--color-bg-elevated` | `#FAF8F4` (optional; default = `bg`) |
| Display + CTA text | `--color-ink` | `#1C1B19` |
| Deck | `--color-ink-muted` | `#5C5852` |
| Folio | `--color-ink-subtle` | `#8A847A` |
| Gutter / stack hairline | `--color-line` | `#D9D2C7` 1px |
| CTA hover | `--color-accent` | `#6E5A3E` underline |
| Focus ring | C28 | 2px accent or line-strong |

No overlay scrim on photo. No text on photo.

---

## 3. Desktop HF (`lg` / `xl`)

### Section

| Prop | Spec |
|------|------|
| `min-height` | `100svh` |
| Max width outer | `container-wide` 90rem centered |
| Side gutter | `space-8` (2rem) from viewport to diptych edges **or** full-bleed photo with type page inset — **prefer:** diptych within `container-wide` with `px-space-8` |
| Display | CSS Grid 12 cols, `column-gap: 0` (gutter is hairline, not gap) |

### Grid

| Region | `lg` | `xl` |
|--------|------|------|
| Photo | `grid-column: 1 / 9` (8 cols ≈ 66%) | `1 / 10` (9 cols ≈ 75%) |
| Type page | `9 / 13` (4 cols) | `10 / 13` (3 cols) |

Hairline: 1px absolute between columns or `border-inline-start` on type page.

### Photo plate

| Prop | Spec |
|------|------|
| Size | 100% of grid cell; height 100% of section |
| `object-fit` | `cover` |
| `object-position` | `center` default; tune per asset toward light, quiet toward gutter |
| Radius | `radius-none` |
| Alt | Meaningful room description |

### Type page

| Prop | Spec |
|------|------|
| Height | 100% section |
| Padding | `space-8` (2rem) all sides; `xl` may use `space-8` top/bottom, `space-7` inline |
| Flex | column; `justify-content: flex-start`; `padding-top` already book margin |
| Stack gap | folio → display: `space-4` (1rem) |
| | display → deck: `space-5` (1.5rem) |
| | deck → CTA: `space-6` (2rem) |

### Type sizes (desktop)

| Element | Role | Size |
|---------|------|------|
| Folio | caption | 0.8125rem / 1.4 / tracking 0.06em / weight 500 / Figtree / uppercase optional |
| Display | display-xl @ `xl`; display-l @ `lg` | 4.5rem / 3rem |
| Deck | body-sm | 0.9375rem |
| CTA | body-sm or caption | underline on hover |

Display max-width: ~28ch. Deck max-width: 100% of type column.

---

## 4. Tablet HF (`md`)

### Layout

Stack (T2 locked):

| Region | Spec |
|--------|------|
| Photo | width 100%; `min-height: 55vh`; `max-height: 65vh` |
| Hairline | horizontal 1px under photo |
| Type page | width 100%; bg `color-bg`; padding `space-7` (1.5rem) |

### Type sizes

| Element | Role |
|---------|------|
| Display | display-l (2rem→ escalate if needed) — use **display-m** (1.75–2.25rem) if wrap > 3 lines |
| Folio / deck / CTA | same roles as desktop |

Stack gaps: folio→display `space-3`; display→deck `space-5`; deck→CTA `space-6`.

---

## 5. Mobile HF (`base`)

| Region | Spec |
|--------|------|
| Photo | width 100%; height `min(58vh, 28rem)` |
| Type page | padding `space-5` (1.5rem → token space-5 = 1.5rem yes) |
| Bottom clearance | type page `padding-bottom: calc(space-8 + bottom-nav-height + env(safe-area-inset-bottom))` |

### Type sizes

| Element | Role |
|---------|------|
| Display | **display-l** max on mobile (2rem); do not force display-xl |
| Deck | body-sm |
| CTA | min tap padding 12px Y / 4px X beyond text (≥44px hit) |

---

## 6. Typography specs

| Token | Font | Weight | LH | Tracking |
|-------|------|--------|----|----------|
| display-xl | Newsreader | 500 | 1.08 | -0.02em |
| display-l | Newsreader | 500 | 1.12 | -0.015em |
| display-m | Newsreader | 500 | 1.15 | -0.01em |
| body-sm | Figtree | 400 | 1.5 | 0 |
| caption | Figtree | 500 | 1.4 | 0.06em |

Color mapping: §2.

---

## 7. Component instance specs

### C08 FolioLabel

- Text: kicker slot  
- Color: `ink-subtle`  
- Element: `<p>` or `<span>` (not `h1`)

### C10 DisplayBlock

- Element: `<h1 id="hero-heading">`  
- 2–3 lines with soft wraps (`<br />` allowed for editorial breaks)  
- Color: `ink`

### C11 Deck

- Element: `<p>`  
- Color: `ink-muted`

### C06 CTA

- Element: `<a>`  
- Default: `ink`; hover/focus: `accent` + underline  
- Href: `/work` or `#featured-projects` (decide at route build)  
- Focus: C28 ring  

### C21 Gutter

- Desktop: `border-inline-start: 1px solid var(--color-line)` on type page  
- Stack: `border-block-start: 1px solid var(--color-line)` on type page  

### C01 / C02

- Header over hero: transparent/`bg` with optional bottom hairline when not scrolled  
- Wordmark: Figtree or display — **recommend Figtree Title weight** for chrome consistency  
- Bottom nav: fixed; does not change hero grid  

---

## 8. Motion specs

| Step | Target | Duration | Ease | Notes |
|------|--------|----------|------|-------|
| 1 | Photo opacity 0→1 + scale 1.04→1 | `cinematic` 1000–1400ms | emphasize | Reduced: opacity only 0ms–short |
| 2 | Folio + h1 | `medium` 400–550ms; stagger 80–120ms | emphasize | |
| 3 | Deck | `short`–`medium` | standard | after display |
| 4 | CTA | `short` 200–280ms | standard | last |
| Dwell | Photo y parallax | scroll-linked | — | `depth.rich` desktop; `subtle` mobile |
| Type page | — | — | — | `depth.none` always |

GSAP/ScrollTrigger allowed; respect `prefers-reduced-motion`.

---

## 9. Assets

| Asset | Spec |
|-------|------|
| Hero image | Interior per photography brief; export WebP + JPG fallback; ≥2400px wide; compress |
| Path | `src/assets/images/hero-*.webp` |
| LQIP optional | Tiny blur placeholder — settle to sharp (MDS loading) |

---

## 10. Placeholder copy

*(Structure locked; final voice pass can refine — must pass anti-SEO-banner rules.)*

| Slot | Draft |
|------|--------|
| Folio | `Twelve Trees Elements` |
| Display L1 | `Rooms composed` |
| Display L2 | `with quiet precision.` |
| Deck | `Luxury residential & commercial interiors in Mumbai & Navi Mumbai.` |
| CTA | `View selected work` |

Do not replace with keyword-stuffed H1 essays.

---

## 11. Acceptance criteria

- [ ] Diptych desktop; stack `md`↓  
- [ ] Gutter hairline present and intentional  
- [ ] No text overlay on photo  
- [ ] Tokens match Phase 1 hex/type/space  
- [ ] Components match C08/C10/C11/C06/C16/C21  
- [ ] Motion + reduced-motion per §8  
- [ ] One `h1`; skip link works  
- [ ] CTA is text link, not primary button  
- [ ] Bottom nav does not cover CTA  

---

## 12. Document control

**Phase 4.1 frozen.** Do not change Hero HF UI specs without an explicit revision request.

**Next (only when requested):** Phase 4.2 — Brand Philosophy high-fidelity UI.
