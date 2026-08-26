# Phase 4 — High-Fidelity UI: Why Choose

**Status:** Approved and frozen (Phase 4.4)  
**Depends on:** Experience Design Why Choose (3.4 frozen) · Why Choose art direction · Design System · Components · Featured Projects HF (4.3)  
**Goal:** Spec precise enough to implement in React without redesign.  
**Out of scope:** JSX · Services HF · icons/stats  

**Locked:** Vertical ledger · Craft · Fit · Clarity · spacing/type/motion · placeholder structure.
---

## Table of contents

1. [Implementation tree](#1-implementation-tree)
2. [Surface & color](#2-surface--color)
3. [Desktop / tablet / mobile HF](#3-desktop--tablet--mobile-hf)
4. [Typography specs](#4-typography-specs)
5. [Component instance specs](#5-component-instance-specs)
6. [Motion specs](#6-motion-specs)
7. [Placeholder copy](#7-placeholder-copy)
8. [Acceptance criteria](#8-acceptance-criteria)
9. [Approval gate](#9-approval-gate)

---

## 1. Implementation tree

```text
<section id="why-choose" aria-labelledby="why-heading">
  C20 SectionShell (text / default)
    C08 FolioLabel
    C09 SectionHeading id="why-heading"  → h2
    C11 optional frame (one line)
    ol.ledger (list-none or styled indices via C12)
      li: C12 + title (h3) + gloss (p)   ×3  Craft · Fit · Clarity
</section>
```

No images, icons, cards, or C15 plates.

---

## 2. Surface & color

| Element | Token | Value |
|---------|-------|-------|
| Section bg | `--color-bg` | `#F3EFE8` |
| Heading / titles | `--color-ink` | `#1C1B19` |
| Gloss | `--color-ink-muted` | `#5C5852` |
| Folio / index | `--color-ink-subtle` | `#8A847A` |
| Optional hairline | `--color-line` | `#D9D2C7` |

---

## 3. Desktop / tablet / mobile HF

**Layout locked:** vertical ledger only (D1) at all breakpoints.

### Shell

| Prop | `lg+` | `md` | `base` |
|------|-------|------|--------|
| Top padding | `space-10` | `space-10` | `space-10` |
| Bottom padding | `space-10` | `space-10` | `space-10` + bottom-nav clearance |
| Inline padding | `space-8` | `space-7` | `space-5` |
| Content max | `container-text` 42rem (or 65ch measure) | same | 100% |

### Stack gaps

| Gap | Token |
|-----|-------|
| Folio → heading | `space-3`–`space-4` |
| Heading → frame | `space-3` |
| Frame → first pillar | `space-7`–`space-8` |
| Between pillars | `space-7`–`space-8` |
| Index → title | `space-2` |
| Title → gloss | `space-3` |

### Measure

- Gloss / frame: `max-width: 65ch`  
- Titles: natural width  

Optional: 1px hairline between pillars — not required if space is clear.

---

## 4. Typography specs

| Element | Role | Font | Size | Color |
|---------|------|------|------|-------|
| Folio | caption | Figtree 500 | 12–13px, tracking 0.06em | ink-subtle |
| Heading | title | Figtree 600 | 20–24px | ink |
| Frame | body-sm | Figtree 400 | 15px | ink-muted |
| Index | index | Figtree 500 | 14–16px, tracking 0.04em | ink-subtle |
| Pillar title | title | Figtree 600 | 20–24px | ink |
| Gloss | body | Figtree 400 | 16–18px, lh 1.6 | ink-muted |

Heading calmer than Philosophy belief (no Display XL here).

---

## 5. Component instance specs

### C08 Folio

e.g. `Why Twelve Trees`

### C09 Heading

`<h2 id="why-heading">` — short section title

### C12 Index

`01` `02` `03` — text, not animated counters

### Pillar title

`<h3>` inside each `li`

### Gloss

Single `<p>` — one sentence

### C13 usage

Compose ledger row pattern from Phase 2 without card chrome (no border box, no shadow, no icon slot).

---

## 6. Motion specs

| Beat | Spec | Token |
|------|------|-------|
| Header cluster | opacity settle | `medium` · R3–R4 |
| Each pillar | index → title → gloss | `stagger.editorial` 80–120ms · `short`–`medium` |
| Depth | none | `depth.none` |
| Reduced motion | static final | — |

No parallax, no card lift.

---

## 7. Placeholder copy

*(Must pass swap-name / evidence / anti-values tests before launch.)*

| Slot | Draft |
|------|--------|
| Folio | `Why Twelve Trees` |
| Heading | `Reasons to engage` |
| Frame | `After the work, the criteria.` |
| 01 title | `Craft` |
| 01 gloss | `Finishes, joinery, and site follow-through hold to the standard you saw in the rooms above.` |
| 02 title | `Fit` |
| 02 gloss | `Plans follow how your household or team actually moves — not a repeated lookbook layout.` |
| 03 title | `Clarity` |
| 03 gloss | `Scope, decisions, and timelines stay visible so the path from concept to handover stays understandable.` |

---

## 8. Acceptance criteria

- [ ] Energy brake after Featured Projects (`space-10`)  
- [ ] Vertical ledger only; Craft · Fit · Clarity  
- [ ] No icons, photos, stats, cards  
- [ ] Gloss measure ≤65ch; rests between pillars  
- [ ] Low–medium motion; reduced-motion OK  
- [ ] Decision tests still pass with final copy  

---

## 9. Document control

**Phase 4.4 frozen.** Do not change Why Choose HF UI specs without an explicit revision request.

**Next (only when requested):** Phase 4.5 — Services high-fidelity UI.
