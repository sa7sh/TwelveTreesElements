# Phase 3 — Experience Design: Featured Projects

**Status:** Approved and frozen (Phase 3.3)  
**Phase:** 3 — Experience Design (section 3 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Featured Projects art direction (frozen) · Curatorial A→B→C · Design System · Components · MDS · Philosophy experience (3.2)  

**Out of scope:** React · Phase 4 · Work index page layout (folio link target only)

**Locked:** Progressive A→B→C exhibition · no grid · filmstrip on tablet/mobile · max motion with one plane · captions off-image.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Brand Philosophy](#3-handoff-from-brand-philosophy)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots & curation](#8-content-slots--curation)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Proof chapter** — exhibition, not archive. Belief tested with curated rooms.

**User should feel:** Desire + trust in taste (“shown like art”).  
**User should do:** View A→B→C; optional open project; folio to full Work.

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `wide` |
| Folio + optional deck | C08 · C11 |
| Project image | C15 ProjectPlate |
| Caption | C14 EditorialCaption |
| Exhibit link | Plate wraps link to case study (when routes exist) |
| View all | C06 TextLink |
| Rests | `space-9`–`space-10` between exhibits |

---

## 3. Handoff from Brand Philosophy

| From Philosophy | Into Projects |
|-----------------|---------------|
| Reading / type | **Looking / image** |
| Low motion | **Maximum motion budget** |
| Open loop (“show me”) | First plate **A** answers |

**Top rest:** `space-10` after Philosophy exit.

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout — progressive exhibition (not grid)

```text
[ space-10 ]

folio “Selected work”
optional one-line deck
[ space-6 ]

EXHIBIT A — Signature (primary)
┌────────────────────────────────────────────┐
│  C15 plate ~75–90% of container-wide       │
│  min-height ~70–85vh (dominant)            │
└────────────────────────────────────────────┘
     C14 caption under or ~3-col side caption
[ space-10 ]

EXHIBIT B — Versatility
┌──────────────────────────────┐
│  plate ~70–80% width         │
│  alternate alignment (e.g.   │
│  margin-inline-start auto)   │
└──────────────────────────────┘
     C14
[ space-9 ]

EXHIBIT C — Emotional close
┌────────────────────────────────────────────┐
│  plate large (may match B or slightly up)  │
└────────────────────────────────────────────┘
     C14
[ space-7 ]
C06 View all work
[ space-10 → Why Choose ]
```

### Grid / alignment options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Full-width-dominant plates; B right-aligned; A & C left/full | Clear A→B→C rhythm |
| **D2** | All plates centered same width | Reject — catalog feel |
| **D3** | CSS multi-column masonry | Reject — art direction forbids |

**Caption:** Prefer **under plate** full measure for simplicity; optional side caption for A only on `xl` (3-col meta / 9-col image) if it stays off-image.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 |
| Deck | C11 Body sm |
| Project title | C14 → Title |
| Meta | Caption |
| View all | C06 |

### Visual hierarchy (per exhibit)

1. Photograph  
2. Title  
3. Meta  
4. Section folio (weak)

### Composition rules

- Captions **never** over subject.  
- `radius-none` on plates.  
- Asymmetry via alignment, not card chrome.

---

## 5. Tablet experience

**Breakpoint:** `md`

### Layout

Vertical filmstrip (same as mobile logic, larger plates):

- A taller (~65–75vh)  
- B & C ~50–60vh  
- Captions always under  
- Horizontal padding `space-7`  
- Alternate alignment optional (B shift) if width allows without looking broken  

No 2-column project grids.

### Motion

Downgrade depth to `standard`/`subtle`; keep progressive enter.

---

## 6. Mobile experience

**Breakpoint:** `base`

### Layout

```text
folio → deck
A plate full-bleed width (inset optional space-0–5)
caption
[ space-9 ]
B plate + caption
[ space-9 ]
C plate + caption
[ space-6 ]
View all work
[ space-10 + bottom-nav clearance → Why Choose ]
```

- A first and tallest (~60–70vh).  
- No hover deepen — tap opens later route.  
- Titles always visible in caption (not hover-only).

### Motion

`depth.subtle`; one plane at a time; reduced motion static.

---

## 7. Motion choreography

| Beat | Experience | Token / rank |
|------|------------|--------------|
| Approach | After Philosophy silence | — |
| A enter | Strongest presence | R6 · `cinematic`/`narrative` · `depth.rich` desktop |
| A dwell | Soft depth | parallax/scale amp.soft–present |
| Rest | Negative space | no motion in spacer |
| B enter | Quieter than A | R5 · `narrative` |
| C enter | Strong close | R5–R6 · memorable settle |
| Hover desktop | Deepen plate only | amp.present |
| Exit | Step down to Why Choose | calm |

**Concurrency:** Never parallax A+B+C together.  
**Reduced motion:** Final crops; optional short opacity only.

---

## 8. Content slots & curation

| Exhibit | Narrative job | Casting |
|---------|---------------|---------|
| **A** | Signature standard | Closest to Hero spirit / clearest taste |
| **B** | Versatility without rupture | Different typology/scale; same language |
| **C** | Emotional close | Strongest lasting plate before Why Choose |

Selection: narrative, not newest/largest/budget. Max 3–4 exhibits; fourth only with distinct job.

Each: real title · place or typology · one hero frame.

---

## 9. QA checklist

- [ ] Not a portfolio grid / Elementor widget  
- [ ] A→B→C roles clear; air between rooms  
- [ ] Captions off-image; real names  
- [ ] Max motion with restraint; reduced-motion OK  
- [ ] Folio to Work; no Home filters  
- [ ] Energy brake (`space-10`) into Why Choose  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.3 frozen.** Do not change Featured Projects layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.4 — Why Choose experience design.
