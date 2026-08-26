# Phase 3 — Experience Design: Brand Philosophy

**Status:** Approved and frozen (Phase 3.2)  
**Phase:** 3 — Experience Design (section 2 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Brand Philosophy art direction (frozen) · Design System (Phase 1) · Components (Phase 2) · Motion Design System · Hero experience (Phase 3.1 — frozen)  

**Out of scope:** React · Phase 4 mocks · other sections  

**Locked:** D1 text+optional plate (D2 if no asset) · stack on tablet/mobile · page-turn rests · low motion.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Hero](#3-handoff-from-hero)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Editor’s letter** after the Hero spread — reading mode, not a second hero.

**User should feel:** “I understand what this studio believes.”  
**User should do:** Read belief + paragraph; optionally note craft detail; scroll toward Selected Work for proof.

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `text` / `default` |
| Folio | C08 |
| Belief | C10 Display L/M |
| Body | C11 |
| Optional truths | C13-like typographic lines (or compact C11 + C12 if numbered — **prefer unnumbered short lines** per art direction; max 3) |
| Material plate | C17 (optional) |
| Optional folio cue | C06 “Selected work” |
| Shell padding rests | Phase 1 `space-9`–`space-10` |

---

## 3. Handoff from Hero

| From Hero | Into Philosophy |
|-----------|-----------------|
| Diptych / photo dominant | Photo dominance **removed** |
| Type page paper | **Same `bg` / elevated paper** continues |
| Outer margins | **Match** Hero type-page gutter language |
| Motion high | Motion **low** |

**Top rest:** `space-10` (page-turn air) after Hero band ends.

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Text column ~7 cols + material plate ~4 cols + gutter | Matches art direction; plate optional |
| **D2** | Text only, centered narrow measure | Safer if no plate asset; less craft evidence |
| **D3** | Belief full-bleed width, body narrow centered below, plate below belief | Acceptable; watch second-hero feel if plate too large |

**Recommendation: D1** when C17 asset exists; **D2** if not (do not invent stock).

### Composition (D1)

```text
[ space-10 from Hero ]

┌─────────────────────────────┬──────────┐
│ folio                       │          │
│                             │  C17     │
│ BELIEF (Display, wider)     │  detail  │
│                             │  plate   │
│      [ space-8–9 ]          │  ~1/4–   │
│                             │   1/3 w  │
│ Body (narrower measure)     │          │
│                             │          │
│      [ space-7 ]            │          │
│ Truth · Truth · Truth       │          │
│ (optional vertical)         │          │
│                             │          │
│ [optional C06]              │          │
└─────────────────────────────┴──────────┘

[ space-10 → Featured Projects ]
```

- Reading side = text (LTR left). Plate aligns **top with belief**.  
- Belief measure wider than body (editorial). Body **55–70ch** inside text column.  
- Plate max ~⅓ section width; height ≤ belief + start of body — **subordinate**.

### Alignment

- Folio tight to belief (`space-3`–`space-4`).  
- Long rest belief → body (`space-8`–`space-9`).  
- Truths: vertical stack, `space-5`–`space-7` between.  
- No type on plate.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 Caption |
| Belief | C10 Display L (xl) / Display M (lg) — 2–4 lines |
| Body | C11 Body — one paragraph |
| Truths | Title or Body sm — short phrases |
| Cue link | C06 |

### Visual hierarchy

1. Belief  
2. Body  
3. Truths  
4. Plate (peripheral)  
5. Folio  

### Motion

Low budget — §7.

---

## 5. Tablet experience

**Breakpoint:** `md`

### Layout

**Stack (recommended):**

```text
folio → belief → 
[optional C17 full-width short strip] →
body → truths → optional cue
```

- Plate between belief and body (art direction) OR after body before truths — **prefer between belief and body**.  
- Plate height: short strip (~12–20rem max), not a room hero.  
- Horizontal padding `space-7`.  
- Belief may use full container-text width.

### Typography

- Display M for belief if wrapping gets heavy.  
- Same hierarchy.

### Motion

Same as desktop; no side-column parallax.

---

## 6. Mobile experience

**Breakpoint:** `base`

### Layout

Single column; padding `space-5`.

```text
[ space-9–10 from Hero ]
folio
belief (Display M / L per tokens)
[ space-8 ]
optional plate strip (short)
[ space-6 ]
body
[ space-7 ]
truths
optional C06
[ space-10 → Projects ]
```

- Bottom nav clearance on exit.  
- No multi-column truths.

### Typography / hierarchy

Unchanged roles; belief capped so 2–4 lines remain readable without dominating like a poster quote.

### Motion

`depth.none` on type; plate `none` or `subtle`. Reduced motion: static.

---

## 7. Motion choreography

| Beat | Experience | Token |
|------|------------|-------|
| Approach | Soft after Hero release | — |
| Folio + belief | Settle | `medium` · `ease.emphasize` |
| Body | Follows | `short`–`medium` · after long rest (rest is layout, not delay hack) |
| Plate | Quiet presence | `depth.none`/`subtle` |
| Truths | Optional `stagger.editorial` | R3–R4 |
| Exit | Long air — no flourish | — |

**Reduced motion:** final layout immediate.

---

## 8. Content slots

| Slot | Rules (from frozen art direction) |
|------|-----------------------------------|
| Belief | Studio conviction — not mission/vision/values |
| Body | One paragraph — how belief shows up |
| Truths | ≤3 typographic lines — not icon cards |
| Plate | Joinery/material detail only — optional |
| Cue | Optional folio to Selected Work |

Pass swap-name / anti-manifesto tests before Phase 4 copy lock.

---

## 9. QA checklist

- [ ] Feels like page-turn from Hero (same paper, matched margins)  
- [ ] Type-dominant; not second hero  
- [ ] Long rest after belief; large exit before Projects  
- [ ] Plate optional & subordinate (or absent)  
- [ ] No icon/value cards  
- [ ] Low motion; reading ~8–20s natural  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.2 frozen.** Do not change Brand Philosophy layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.3 — Featured Projects experience design.
