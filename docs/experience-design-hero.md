# Phase 3 — Experience Design: Hero

**Status:** Approved and frozen (Phase 3.1)  
**Phase:** 3 — Experience Design (section 1 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Hero art direction (frozen) · Design System (Phase 1) · Components (Phase 2) · Motion Design System  

**Out of scope:** React · high-fidelity pixel mocks (Phase 4) · other homepage sections  

**Locked:** Desktop diptych 8–9/3–4 · tablet/mobile stack (T2) · folio TextLink CTA · gutter load-bearing.

---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Desktop experience](#3-desktop-experience)
4. [Tablet experience](#4-tablet-experience)
5. [Mobile experience](#5-mobile-experience)
6. [Motion choreography](#6-motion-choreography)
7. [Content slots](#7-content-slots)
8. [QA checklist](#8-qa-checklist)
9. [Approval gate](#9-approval-gate)

---

## 1. Section goal

First viewport communicates premium taste **before** long reading: monograph **diptych** (photo plate | typographic page). Signature = gutter.

**User should feel:** “This studio designs exceptional spaces.”  
**User should do:** Optionally follow folio CTA into Work / scroll to Philosophy.

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Skip | C27 |
| Header (above hero) | C01 (`lg+`); wordmark-only + menu trigger on small |
| Bottom nav | C02 (does not sit *inside* hero; overlays viewport bottom on mobile) |
| Diptych | C16 |
| Photo | Part of C16 / plate |
| Folio / kicker | C08 |
| Display lines | C10 |
| Deck | C11 |
| CTA | C06 (folio TextLink) — not loud C04 in hero |
| Hairline gutter | C21 |
| Shell | C20 `wide` / `fullBleed` for media edge |

---

## 3. Desktop experience

**Breakpoint:** `lg` (1024+) and `xl` refinements.

### Layout

- Hero band = **one viewport tall (min-height: 100svh)** minus optional header overlap.  
- Header floats above or sits on `bg` with hairline when scrolled (C01).  
- **Diptych grid:** 12 columns inside `container-wide` (90rem) with side gutters `space-8`, **or** full-bleed photo that still meets type page with a clean gutter.

**Recommended grid split**

| Zone | Columns | Width feel |
|------|---------|------------|
| Photo plate | 8–9 | ~70–75% |
| Gutter | hairline / 0 col optical | Join |
| Type page | 3–4 | ~25–30% |

**Alternative considered:** 7/5 split — rejected; photo must dominate per art direction.

### Composition

```text
┌────────────────────────────────┬──────────────┐
│                                │  [folio]     │
│         PHOTO PLATE            │              │
│     (off-center light,         │  Display     │
│      quiet zone at gutter)     │  lines       │
│                                │  (2–3)       │
│                                │              │
│                                │  Deck        │
│                                │              │
│                                │  Text CTA    │
└────────────────────────────────┴──────────────┘
         ← gutter (C21) →
```

- Type page vertical align: **top-weighted title block** with book margins (`space-7`–`space-8` inset from type page edges).  
- Optical: display baseline aligns to a horizontal in the photo (sill / counter) across gutter.  
- CTA last in type stack (`space-6` after deck).

### Alignment

- Photo: object-position toward light subject; quiet pixels toward gutter edge.  
- Type column: left-aligned (LTR) within type page.  
- Wordmark in header independent of diptych.

### Typography

| Slot | Role |
|------|------|
| Kicker | C08 Caption |
| Main lines | C10 Display XL (xl) / Display L (lg) |
| Deck | C11 Body sm or Body |
| CTA | C06 Caption/Body with underline hover |

Measure: display ~18–28ch; deck ≤40ch in narrow type page.

### Visual hierarchy

1. Photo light / material line  
2. Display type  
3. Deck  
4. CTA  
5. Folio (first but weakest)

### Motion (desktop)

See §6. Depth on photo only (`depth.rich` allowed). Type `depth.none`.

---

## 4. Tablet experience

**Breakpoint:** `md` (768–1023).

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **T1** | Keep horizontal diptych with ~65/35 | Possible on landscape tablets |
| **T2 (recommended)** | **Stack:** photo on top (~55–60vh), type page below | Matches art direction mobile logic; safer portrait |

**Recommendation: T2** for all `md` portrait; T1 only if landscape and width ≥900px (optional enhancement, not required for v1).

### Composition (T2)

```text
┌─────────────────────────┐
│      PHOTO PLATE        │  min-height ~55vh
│      (full width)       │
├─────────────────────────┤
│  folio                  │
│  Display (Display L/M)  │
│  Deck                   │
│  CTA                    │
└─────────────────────────┘
```

- Type page padding: `space-7` horizontal, `space-8` vertical.  
- Gutter becomes **horizontal hairline** between photo and type (C21).

### Typography

- Display L → Display M if lines wrap excessively.  
- Still 2–3 lines; no SEO paragraph.

### Motion

- Same choreography, slightly shorter cinematic duration.  
- Parallax `depth.subtle`–`standard` (not rich).

---

## 5. Mobile experience

**Breakpoint:** `base` (<768).

### Layout

- Stack only (art direction locked).  
- Photo ~55–65% of first screen height (not necessarily full svh alone — photo + start of type may share first paint).  
- Prefer: photo ~58vh, type page continues; user sees display start without scrolling if possible.  
- Bottom nav (C02) overlays; hero bottom padding `safe-area` + nav height clearance on type page end.

### Composition

Same as tablet T2; tighter insets `space-5`.

### Typography

- Display M / L scaled per token table (mobile Display XL may be too large — cap at Display L).  
- CTA TextLink with ≥44px hit padding.

### Hierarchy

Unchanged: photo → display → deck → CTA.

### Motion

- `depth.subtle` only.  
- Entrance: image settle then type (`medium`/`narrative`, not full cinematic if jank).  
- Reduced motion: static stack.

### Chrome conflict

- Do not place hero CTA under bottom nav.  
- Header: wordmark + menu (C03); Enquire can live in overlay or bottom nav Contact.

---

## 6. Motion choreography

| Beat | Desktop | Tablet/Mobile | Token |
|------|---------|---------------|-------|
| 0 Load | Atmosphere/bg present | Same | — |
| 1 | Photo reveal + soft settle | Same, softer | `cinematic` / `narrative` · `ease.emphasize` |
| 2 | Folio + Display | Same | `medium` · `stagger.editorial` |
| 3 | Deck | Same | `short`–`medium` |
| 4 | CTA | Same | `short` |
| Dwell | Photo parallax/depth | Subtle depth | `depth.rich` → `subtle` |
| Exit | Soft handoff to Philosophy | Same | `ease.exit` feel |

**Reduced motion:** final composition immediately; no parallax.

---

## 7. Content slots

| Slot | Rules |
|------|--------|
| Photo | Per Hero photography brief — interior, daylight, no people |
| Kicker | Brand or place — Caption |
| Display | 2–3 editorial lines — not keyword H1 essay |
| Deck | 1–2 lines — geography/offer hint |
| CTA | Folio phrase e.g. “View selected work” → Work or #projects |

Exact copy in Phase 4/content pass; structure frozen here.

---

## 8. QA checklist

- [ ] Gutter is load-bearing (remove it → concept fails)  
- [ ] No text overlay on photo subject  
- [ ] No centered banner / left-right generic split  
- [ ] Type page margins feel book-like  
- [ ] CTA is TextLink folio, not fat lead button  
- [ ] Mobile stack; bottom nav clearance  
- [ ] Reduced-motion static OK  
- [ ] Uses only Phase 1 tokens + Phase 2 components  

---

## 9. Document control

**Phase 3.1 frozen.** Do not change Hero layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.2 — Brand Philosophy experience design.
