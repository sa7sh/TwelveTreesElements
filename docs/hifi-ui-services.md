# Phase 4 — High-Fidelity UI: Services

**Status:** Approved and frozen (Phase 4.5)  
**Depends on:** Experience Design Services (3.5) · Services art direction · Design System · Components · Why Choose HF (4.4)  
**Goal:** React-ready implementation spec.  

**Locked:** Vertical offer ledger · Turnkey · Consultancy · Furniture · optional Partial · no fifth umbrella · minimal motion.

---

## 1. Implementation tree

```text
<section id="services" aria-labelledby="services-heading">
  C20 SectionShell (text)
    C08 FolioLabel
    C09/C11 frame → h2#services-heading
    ol.offer-ledger
      li ×3–4: C12 + h3 title + p definition + ul.inclusions (caption)
    optional C06 → /services
</section>
```

---

## 2. Surface & color

| Element | Token |
|---------|-------|
| bg | `--color-bg` `#F3EFE8` |
| titles | `--color-ink` |
| definition | `--color-ink-muted` |
| inclusions / folio / index | `--color-ink-subtle` |

No cards, icons, photos, pricing tables.

---

## 3. Layout (all breakpoints)

Vertical ledger only.

| Prop | `lg+` | `md` | `base` |
|------|-------|------|--------|
| Top / bottom | `space-10` | `space-10` | `space-10` + nav clearance |
| Inline | `space-8` | `space-7` | `space-5` |
| Measure | `container-text` / 65ch | same | 100% |

### Gaps

| Gap | Token |
|-----|-------|
| Folio → frame | `space-3`–`space-4` |
| Frame → first offer | `space-7` |
| Between offers | `space-7`–`space-8` |
| Index → title | `space-2` |
| Title → definition | `space-3` |
| Definition → inclusions | `space-4` |
| Inclusion lines | `space-2` |

---

## 4. Typography

| Element | Role |
|---------|------|
| Folio | caption |
| Frame | body-sm |
| Index | index |
| Offer title | title (h3) |
| Definition | body |
| Inclusions | caption · ink-subtle |

---

## 5. Motion

Minimal: header `medium`; offers optional light `stagger.editorial`; `depth.none`. Reduced motion: static.

---

## 6. Placeholder content

| # | Title | Definition | Inclusions (examples) |
|---|-------|------------|------------------------|
| 01 | Turnkey Design & Execution | From concept through finished space with one accountable studio. | Space planning & 3D · Materials & finishes · Civil / electrical / plumbing coordination · Lighting, flooring & ceilings · Custom furniture & execution |
| 02 | Interior Consultancy | Direction on layout, aesthetics, and materials without full turnkey delivery. | Design concepts & CAD · Mood boards & materials · Site & vendor support · Supervision (optional) |
| 03 | Custom Furniture | Pieces designed and made to match the interior. | Modular & loose furniture · Custom carpentry · Storage & utility · Upholstery · Finishing & installation |
| 04 (opt.) | Partial / Room-scale | Engage for a single room, zone, or phase. | Kitchen / workspace / lobby focus · Staged scope · Same craft standard |

Folio: `Services` · Frame: `Ways to work with us.` · CTA: `Explore services`

---

## 7. Acceptance

- [ ] 3 + optional 4 only; non-overlapping  
- [ ] No umbrella fifth card / icons / photos  
- [ ] Denser than Why Choose; still airy  
- [ ] Tokens only  

## Document control

**Frozen.** Next was 4.6 (included in Phase 4 completion batch).
