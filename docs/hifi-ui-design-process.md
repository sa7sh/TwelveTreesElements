# Phase 4 — High-Fidelity UI: Design Process

**Status:** Approved and frozen (Phase 4.6)  
**Depends on:** Experience Design Design Process (3.6) · art direction · Design System · Components · Services HF (4.5)  
**Goal:** React-ready implementation spec.  

**Locked:** Desktop spine D1 · mobile/tablet vertical chapters · Concept · Design · Development · free scroll · reduced-motion static stack.

---

## 1. Implementation tree

```text
<section id="process" aria-labelledby="process-heading">
  C20 SectionShell (default/wide)
    C08 FolioLabel
    C11 frame → associate h2#process-heading
    .processDesktop (lg+ only)
      C19 ProcessSpine
      ol steps: C18 ×3
    .processStack (md↓ / reduced-motion always usable)
      C18 ×3 stacked
</section>
```

Prefer one DOM ordered list; CSS switches spine vs stack. Reduced motion → stack layout.

---

## 2. Surface & color

| Element | Token |
|---------|-------|
| bg | `--color-bg` |
| active title | `--color-ink` |
| inactive title | `--color-ink-muted` |
| gloss | `--color-ink-muted` |
| index / rail | `--color-line` / `ink-subtle` |
| rail | 1px `color-line` |

No icons, chevrons, portfolio plates.

---

## 3. Desktop HF (`lg+`)

| Prop | Spec |
|------|------|
| Padding Y | `space-10` |
| Padding X | `space-8` |
| Band min-height | ~60–80vh |
| Stations | 3 equal columns (~4/12 each) |
| Rail | horizontal hairline through markers under indices |
| Per step | index → title (h3) → gloss; measure ≤36ch |
| Gaps in step | index→title `space-2`; title→gloss `space-3` |

Active step (scroll): title `ink` weight 600; others `ink-muted` 500 — not color-only.

---

## 4. Tablet / mobile HF

Vertical chapters:

```text
01 Concept + gloss
[ space-8 ]
02 Design + gloss
[ space-8 ]
03 Development + gloss
```

| Prop | `md` | `base` |
|------|------|--------|
| Padding X | `space-7` | `space-5` |
| Hide spine | yes | yes |
| Bottom | `space-10` + nav clearance on base | |

No horizontal scroll / pin trap.

---

## 5. Typography

| Element | Role |
|---------|------|
| Folio | caption |
| Frame | body-sm |
| Index | index |
| Title | title |
| Gloss | body-sm / body |

---

## 6. Motion

| Beat | Spec |
|------|------|
| Header | `medium` |
| Scroll-linked desktop | activate 01→02→03 · `narrative` · R6 story |
| Rail emphasis | `amp.soft` optional |
| Enter stack (mobile) | light `stagger.editorial` |
| Reduced motion | all steps fully visible static; no scrub |
| Pinning | off |

---

## 7. Placeholder copy

| Slot | Draft |
|------|--------|
| Folio | `How we work` |
| Frame | `From first conversation to finished space.` |
| 01 Concept | We listen to how you live and work, then shape a clear direction together. |
| 02 Design | Plans, material boards, and visualizations make the project visible before build. |
| 03 Development | Coordination and on-site execution hold quality, time, and decisions in view. |

---

## 8. Acceptance

- [ ] Exactly three steps; spine desktop / stack mobile  
- [ ] Story clear with motion off  
- [ ] No icon cards / clip-art arrows  
- [ ] Tokens only  

## Document control

**Frozen.**
