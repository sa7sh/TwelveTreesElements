# Phase 3 — Experience Design: Why Choose

**Status:** Approved and frozen (Phase 3.4)  
**Phase:** 3 — Experience Design (section 4 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Why Choose art direction (frozen) · Design System · Components · MDS · Featured Projects experience (3.3)  

**Out of scope:** React · Phase 4 · Services layouts  

**Locked:** Vertical ledger D1 only · Craft · Fit · Clarity · no imagery/icons/cards · energy brake after Projects.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Featured Projects](#3-handoff-from-featured-projects)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Decision / hire-logic chapter** after proof.

**User should think:** “I understand exactly why I would trust this studio.”  
**Not:** “They seem professional.”

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `text` / `default` |
| Folio | C08 |
| Section heading / frame | C09 · optional C11 one-liner |
| Pillars | C12 IndexMark + C13 LedgerItem ×3 |
| Hairlines (optional between items) | C21 |
| No images / icons | — |

---

## 3. Handoff from Featured Projects

| From Projects | Into Why Choose |
|---------------|-----------------|
| Image peak (Exhibit C) | **Type-only field** |
| Max motion | **Low–medium** · energy brake |
| Desire warm | Reasons now earned |

**Top rest:** `space-10` (emotional brake).

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Vertical ledger in `container-text` / narrow | Frozen art direction |
| **D2** | Three columns cardless | **Rejected** at art-direction freeze |
| **D3** | Two-column title \| gloss | Optional later; not v1 — keep single stack for clarity |

**Recommendation: D1 only.**

### Composition

```text
[ space-10 from Projects ]

folio
[ space-3–4 ]
heading (+ optional frame line)
[ space-7–8 ]

01
Craft title
Gloss sentence.
[ space-7–8 ]

02
Fit title
Gloss sentence.
[ space-7–8 ]

03
Clarity title
Gloss sentence.

[ space-10 → Services ]
```

### Grid / alignment

- Single reading column, **55–70ch** gloss measure.  
- Index above or left-margin-aligned to title (ledger). Prefer **index above title** for simpler responsive parity.  
- Left-aligned LTR; outer gutters = monograph (`space-8`).  
- Optional hairline between pillars — space alone is enough.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 Caption |
| Heading | C09 Title or Display M (calmer than Philosophy belief) |
| Frame | C11 Body sm — one line max |
| Index | C12 |
| Title | Title (sans) |
| Gloss | Body |

### Visual hierarchy

1. Reason titles (after index cue)  
2. Heading  
3. Glosses  
4. Folio  

### Imagery

**None.**

---

## 5. Tablet experience

**Breakpoint:** `md`

Same vertical ledger; padding `space-7`; measure may widen slightly but stay ≤70ch. No three-up.

---

## 6. Mobile experience

**Breakpoint:** `base`

```text
[ space-10 + clearance if needed ]
folio → heading → frame
01 / title / gloss → rest
02 / title / gloss → rest
03 / title / gloss
[ space-10 + bottom-nav clearance → Services ]
```

Padding `space-5`. Hit areas irrelevant unless titles become links (default: not links).

---

## 7. Motion choreography

| Beat | Experience | Token |
|------|------------|-------|
| Approach | Soft brake after C | — |
| Header cluster | Quiet settle | `medium` |
| Each pillar | Index → title → gloss | `stagger.editorial` · R3–R4 |
| Between pillars | Layout rest, not motion | — |
| Exit | Calm | — |

`depth.none`. Reduced motion: static final ledger.

---

## 8. Content slots

| Slot | Locked pillar | Writing rules |
|------|---------------|---------------|
| 01 | **Craft** | Making / finish / follow-through |
| 02 | **Fit** | Life / brief / specificity |
| 03 | **Clarity** | Scope / decisions / path |

Title 2–5 words · gloss one sentence · swap-name + evidence tests · no mission/values/stats.

---

## 9. QA checklist

- [ ] Energy down after Projects  
- [ ] Vertical ledger only; no icons/cards/photos/stats  
- [ ] Craft · Fit · Clarity non-overlapping  
- [ ] Long rests; essay measure  
- [ ] Decision tests pass (trust articuable)  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.4 frozen.** Do not change Why Choose layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.5 — Services experience design.
