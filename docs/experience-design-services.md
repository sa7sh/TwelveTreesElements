# Phase 3 — Experience Design: Services

**Status:** Approved and frozen (Phase 3.5)  
**Phase:** 3 — Experience Design (section 5 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Services art direction (frozen) · Design System · Components · MDS · Why Choose experience (3.4)  

**Out of scope:** React · Phase 4 · Design Process layouts · pricing  

**Locked:** Vertical ledger D1 · Turnkey · Consultancy · Furniture · optional Partial · no fifth umbrella · minimal motion.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Why Choose](#3-handoff-from-why-choose)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Offer chapter** — *how you can hire* after Decision.

**User should think:** “I know which way I could hire them.”  
**Not only:** “They do interiors.”

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `text` / `default` |
| Folio | C08 |
| Framing line | C11 |
| Offers | C12 + C13 (definition + inclusions as caption lines) |
| Optional folio to Services page | C06 |
| No icons / photos / cards | — |

---

## 3. Handoff from Why Choose

| From Why Choose | Into Services |
|-----------------|---------------|
| Hire logic (why trust) | **Engagement types (what to buy)** |
| Low–medium motion | **Minimal motion** |
| Three pillars | Three–four offers |

**Top rest:** `space-10` (chapter continuity, still calm).

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Vertical offer ledger (Why Choose family, denser) | Frozen art direction |
| **D2** | Two-column title \| inclusions | Allowed only if cardless & airy — **defer**; v1 = D1 |
| **D3** | 2×2 / 3-up cards | **Rejected** |

**Recommendation: D1.**

### Composition

```text
[ space-10 ]

folio “Services” / “What we do”
[ space-3–4 ]
framing line (one sentence)
[ space-7 ]

01  Turnkey Design & Execution
    Definition sentence.
    inclusion · inclusion · inclusion · …  (4–6)
[ space-7–8 ]

02  Interior Consultancy
    Definition.
    inclusions…
[ space-7–8 ]

03  Custom Furniture
    Definition.
    inclusions…
[ space-7–8 ]

04  Partial / Room-scale   (optional)
    Definition.
    inclusions…

[ optional C06 ]
[ space-10 → Design Process ]
```

### Grid / alignment

- Single column, gloss/definition measure **55–70ch**.  
- Inclusions: caption size, lower contrast; wrap as phrase list or stacked caption lines — **not** a dense 12-bullet contract.  
- Index above title (parity with Why Choose).  
- Gutters `space-8`.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 |
| Frame | C11 Body sm |
| Index | C12 |
| Offer title | Title |
| Definition | Body |
| Inclusions | Caption / Body sm · `ink-subtle` |

### Visual hierarchy

1. Offer titles  
2. Definitions  
3. Frame / folio  
4. Inclusions (quietest)

### Imagery

**None.**

---

## 5. Tablet experience

Same ledger; padding `space-7`; no multi-column offer cards.

---

## 6. Mobile experience

```text
folio → frame
01…04 stacked with rests
[ space-10 + bottom-nav clearance → Process ]
```

Padding `space-5`. Inclusions may stack vertically for readability (one inclusion per line) if inline dots feel cramped.

---

## 7. Motion choreography

| Beat | Experience | Token |
|------|------------|-------|
| Approach | Continuous calm from Why Choose | — |
| Header | Soft settle | `medium` |
| Offers | Minimal stagger optional | `stagger.editorial` light · R3 |
| Exit | Quiet into Process (Process raises story motion) | — |

`depth.none`. Reduced motion: static.

---

## 8. Content slots

| # | Offer | Must not overlap |
|---|-------|------------------|
| 01 | **Turnkey Design & Execution** | Advice-only positioning |
| 02 | **Interior Consultancy** | Full civil execution as default |
| 03 | **Custom Furniture** | Whole-home turnkey claim |
| 04 | **Partial / Room-scale** (optional) | Silent duplicate of Turnkey |

No fifth umbrella “Interior Design Services.”  
Definition + 4–6 inclusions · boundary tests from art direction.

---

## 9. QA checklist

- [ ] Offer after Decision, before Path  
- [ ] Vertical ledger; no icons/cards/photos/pricing tiers  
- [ ] 3 + optional 4 only; non-overlapping  
- [ ] Denser than Why Choose but still airy  
- [ ] Minimal motion  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.5 frozen.** Do not change Services layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.6 — Design Process experience design.
