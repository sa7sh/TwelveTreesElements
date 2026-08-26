# Phase 4 — High-Fidelity UI: Brand Philosophy

**Status:** Approved and frozen (Phase 4.2)  
**Depends on:** Experience Design Brand Philosophy (3.2 frozen) · Design System · Components · Hero HF (4.1)  
**Goal:** Spec precise enough to implement in React without redesign.  
**Out of scope:** JSX · other sections  

**Locked:** D1/D2 layouts · spacing rests · h2 belief · optional plate · low motion · placeholder copy structure.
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
<section id="philosophy" aria-labelledby="philosophy-heading">
  C20 SectionShell (variant: default / text)
    .philosophyGrid (D1) OR .philosophyStack (D2 / md↓)
      .textColumn
        C08 FolioLabel
        C10 DisplayBlock (belief) id="philosophy-heading"  → use h2 (page already has h1 in Hero)
        C11 BodyBlock
        ul.truths (optional, ≤3) — typographic, not C13 cards
          li > C11-sm phrases
        C06 TextLink (optional cue)
      C17 MaterialDetailPlate (optional)
</section>
```

**Heading level:** `h2` (Hero owns `h1`).

**D2:** omit C17; text column only in `container-text`.

---

## 2. Surface & color

| Element | Token | Value |
|---------|-------|-------|
| Section bg | `--color-bg` | `#F3EFE8` (continuity with Hero type page) |
| Belief | `--color-ink` | `#1C1B19` |
| Body | `--color-ink-muted` | `#5C5852` |
| Folio / truths secondary | `--color-ink-subtle` | `#8A847A` |
| Optional plate | photo only | no border required; if border, `color-line` 1px |
| Cue link | `ink` → hover `accent` | |

---

## 3. Desktop HF (`lg` / `xl`)

### Section shell

| Prop | Spec |
|------|------|
| Top padding | `space-10` (8rem / 128px) from Hero |
| Bottom padding | `space-10` before Featured Projects |
| Inline padding | `space-8` |
| Max width | `container-wide` (90rem) for D1 grid; text column constrained |

### Grid (D1 — with plate)

| Region | Spec |
|--------|------|
| Grid | 12 columns; `column-gap: space-7` (3rem) |
| Text column | `grid-column: 1 / 8` (7 cols) |
| Plate | `grid-column: 9 / 13` (4 cols); `align-self: start` |
| Plate width | ≤⅓ of section content width |

### Grid (D2 — no plate)

| Region | Spec |
|--------|------|
| Text | `container-text` (42rem) centered or start-aligned within wide shell |

### Text column spacing

| Gap | Token |
|-----|-------|
| Folio → belief | `space-3`–`space-4` (0.75–1rem) |
| Belief → body | `space-8`–`space-9` (4–6rem) **long rest** |
| Body → truths | `space-7` (3rem) |
| Between truths | `space-5` (1.5rem) |
| Truths → cue | `space-6` (2rem) |

### Belief measure

- Wider than body: up to ~28–40ch for display lines  
- Body: `max-width: 65ch` within text column  

### Plate (C17)

| Prop | Spec |
|------|------|
| Aspect | ~3/4 or 4/5 portrait detail crop |
| Max height | ≈ belief block + first 2–3 lines of body |
| `object-fit` | `cover` |
| Radius | `radius-none` |
| Position | Top-aligned with belief |

---

## 4. Tablet HF (`md`)

### Layout

Single column stack:

```text
folio → belief → [plate strip] → body → truths → cue
```

| Prop | Spec |
|------|------|
| Padding X | `space-7` |
| Padding Y | top/bottom `space-9`–`space-10` |
| Plate | full width; `max-height: 14rem`–`18rem`; between belief and body |
| Belief | display-m or display-l |

---

## 5. Mobile HF (`base`)

| Prop | Spec |
|------|------|
| Padding X | `space-5` |
| Top | `space-9` min (page turn) |
| Bottom | `space-10` + bottom-nav clearance |
| Plate | full width; `max-height: 12rem` |
| Belief | **display-m** / **display-l** — not display-xl |
| Truths | stacked; no multi-column |

---

## 6. Typography specs

| Element | Role | Font | Size guidance |
|---------|------|------|----------------|
| Folio | caption | Figtree 500 | 12–13px, tracking 0.06em, `ink-subtle` |
| Belief | display-l (`xl`) / display-m (`lg`/`md`/`base`) | Newsreader 500 | per Phase 1 table |
| Body | body | Figtree 400 | 16–18px, lh 1.6, `ink-muted` |
| Truths | body-sm or title-sm | Figtree 500/600 | short phrases, `ink` or `ink-muted` |
| Cue | body-sm link | Figtree | underline hover accent |

Belief: **2–4 lines**, editorial `<br />` OK.

---

## 7. Component instance specs

### C08 Folio

Text e.g. `Philosophy` / `Studio` — not a pill.

### C10 Belief

- `<h2 id="philosophy-heading">`  
- Passes belief writing tests (not mission/vision)

### C11 Body

- Single `<p>` preferred  

### Truths

- `<ul>` with `list-none`; each `<li>` one phrase  
- Max **3**  
- No icons, no C13 card chrome  

### C06 Cue

- Optional: `Selected work` → `#featured-projects`  
- Folio style, not C04  

### C17

- Omit entire node if no asset (D2)  
- `alt` describes material briefly or empty if decorative with caption in nearby text  

---

## 8. Motion specs

| Step | Target | Duration | Ease | Rank |
|------|--------|----------|------|------|
| Folio + belief | opacity + soft y `amp.soft` | `medium` 400–550ms | emphasize | R4 |
| Body | after layout rest | `short`–`medium` | standard | R3 |
| Plate | opacity | `medium` | standard | R3 · depth none/subtle |
| Truths | stagger 80–120ms | `short` | standard | R3 |

Reduced motion: final layout, no y/parallax.

---

## 9. Assets

| Asset | Spec |
|-------|------|
| Material plate | Optional joinery/material detail; WebP; ≤1600px on long edge |
| Path | `src/assets/images/philosophy-detail-*.webp` |

If missing → ship D2 text-only.

---

## 10. Placeholder copy

*(Must pass swap-name / anti-mission tests in polish pass.)*

| Slot | Draft |
|------|--------|
| Folio | `Philosophy` |
| Belief L1 | `We remove until` |
| Belief L2 | `the room can breathe.` |
| Body | `Plans follow how people actually live and work. Materials stay honest. Delivery stays clear — from first conversation through finished space in Mumbai and Navi Mumbai.` |
| Truth 1 | `Craft you can touch` |
| Truth 2 | `Fit to real life` |
| Truth 3 | `Clarity in every decision` |
| Cue | `Selected work` |

---

## 11. Acceptance criteria

- [ ] Page-turn continuity from Hero (same bg, matched margins language)  
- [ ] Type-dominant; plate optional/subordinate or absent  
- [ ] Long rest belief → body; large exit before Projects  
- [ ] h2 belief; no icon cards  
- [ ] Low motion + reduced-motion OK  
- [ ] Phase 1 tokens only  

---

## 12. Document control

**Phase 4.2 frozen.** Do not change Brand Philosophy HF UI specs without an explicit revision request.

**Next (only when requested):** Phase 4.3 — Featured Projects high-fidelity UI.
