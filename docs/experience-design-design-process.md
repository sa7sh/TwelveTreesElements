# Phase 3 — Experience Design: Design Process

**Status:** Approved and frozen (Phase 3.6)  
**Phase:** 3 — Experience Design (section 6 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Design Process art direction (frozen) · Design System · Components · MDS · Services experience (3.5)  

**Out of scope:** React · Phase 4 · Contact CTA layouts · fake timelines  

**Locked:** Desktop spine D1 · mobile/tablet vertical chapters · Concept · Design · Development · free scroll · reduced-motion static stack.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Services](#3-handoff-from-services)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Path chapter** — *what happens if I hire them*, in order.

**User should think:** “I know what happens next if I work with them.”  
**Not only:** “They have a process.”

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `default` / `wide` |
| Folio | C08 |
| Frame line | C11 |
| Steps | C18 ProcessStep ×3 (C12 + title + gloss) |
| Spine | C19 ProcessSpine (desktop) |
| Optional tiny cues | Not portfolio plates — omit in v1 unless assets approved |
| No icon cards | — |

---

## 3. Handoff from Services

| From Services | Into Process |
|---------------|--------------|
| Offer menu | **Sequential path** |
| Minimal motion | **High story motion** |
| What to buy | How work progresses |

**Top rest:** `space-10`.

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Horizontal narrative spine + 3 stations | Art direction primary |
| **D2** | Vertical three chapters (same as mobile) | Fallback if spine too fragile |
| **D3** | Three equal icon cards | **Rejected** |

**Recommendation: D1** on `lg+`; implement D2 structure as the DOM order for a11y/reduced-motion, visually arranged on spine for desktop.

### Composition (D1)

```text
[ space-10 ]

folio “How we work”
frame line
[ space-8 ]

     01 Concept          02 Design          03 Development
        title               title              title
        gloss               gloss              gloss
     ●————————————————●————————————————●     ← C19 hairline rail

[ space-10 → Contact CTA ]
```

### Grid / alignment

- 12-col: three stations in columns 1–4 / 5–8 / 9–12 (equal) **or** slight optical centering on rail.  
- Prefer **equal stations** for clarity; emphasis via motion “active” state, not unequal widths.  
- Index above title; gloss under; measure per station ≤36ch.  
- Rail: `stroke-hairline` through mid/markers; **no** clip-art arrows/chevrons.  
- Min section height: comfortable ~60–80vh so journey reads as a band, not a cramped strip.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 |
| Frame | C11 Body sm |
| Index | C12 |
| Title | Title |
| Gloss | Body sm / Body |

### Visual hierarchy

1. Active step (motion/type weight)  
2. Step titles  
3. Indices  
4. Glosses  
5. Rail (quietest)

### Imagery

Default **none**. No room plates.

---

## 5. Tablet experience

**Breakpoint:** `md`

### Layout options

| Option | Verdict |
|--------|---------|
| Horizontal spine if width ≥900px landscape | Optional |
| **Vertical chapters (recommended)** | Reliable portrait |

**Recommendation:** Vertical stack like mobile (D2), larger type/spacing.

```text
01 Concept + gloss  → space-8
02 Design + gloss   → space-8
03 Development + gloss
```

Hide C19 or show only as short vertical hairline beside indices (optional).

---

## 6. Mobile experience

**Breakpoint:** `base`

```text
folio → frame
[ space-6 ]
01 Concept
   gloss
[ space-8 ]
02 Design
   gloss
[ space-8 ]
03 Development
   gloss
[ space-10 + bottom-nav clearance → Contact ]
```

No horizontal scroll. No pin-trap. Padding `space-5`.

---

## 7. Motion choreography

| Beat | Desktop | Tablet/Mobile | Token / notes |
|------|---------|---------------|---------------|
| Approach | Calm lift from Services | Same | — |
| Header | Settle | Same | `medium` |
| Step enter | Scroll-linked 01→02→03 focus | Vertical stagger on enter | R6 story · `narrative` · `stagger.editorial` |
| Active step | Stronger ink; others muted | Same logic if scroll-spy | not color-only — weight too |
| Rail | Soft emphasis travel | Omit / static | `amp.soft` |
| Exit | Resolve on 03 | Same | — |

**Pinning:** Off by default (free scroll).  
**Reduced motion:** All three steps fully visible static stack; no scrubbing.  
**Concurrency:** One primary story idea — step progression only.

---

## 8. Content slots

| Step | Name | Gloss intent | Fear reduced |
|------|------|--------------|--------------|
| 01 | **Concept** | Listen; form direction | Not heard |
| 02 | **Design** | Plans, boards, viz | Can’t see before build |
| 03 | **Development** | Manage + execute on site | Site chaos |

Exactly three — no fourth. No Services product names as step titles. Short glosses only.

---

## 9. QA checklist

- [ ] Path after Offer, before Invitation  
- [ ] Spine desktop / chapters mobile — not icon cards  
- [ ] 01 Concept · 02 Design · 03 Development only  
- [ ] Story clear with motion off  
- [ ] No portfolio images / clip-art arrows  
- [ ] High story motion with restraint  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.6 frozen.** Do not change Design Process layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.7 — Contact CTA experience design.
