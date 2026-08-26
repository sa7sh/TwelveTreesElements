# Design System Foundation — Twelve Trees Elements

**Status:** Approved and frozen (Phase 1)  
**Phase:** Design System & Experience Design — Foundation  
**Implements:** Frozen art direction + Motion Design System (practical tokens)  
**Stack target:** React 19 · TypeScript · Vite · Tailwind CSS v4 (`@theme` / CSS variables)  
**Out of scope this document:** Components · section layouts · React · high-fidelity mock specs  

**Locked decisions:** Type **A1** (Newsreader + Figtree) · Color **B1** (warm stone + bronze) · Theme **C1** (light only v1)

---

## Table of contents

1. [Governing principles](#1-governing-principles)
2. [Options & recommendation](#2-options--recommendation)
3. [Typography system](#3-typography-system)
4. [Color & material system](#4-color--material-system)
5. [Spacing system](#5-spacing-system)
6. [Shape system](#6-shape-system)
7. [Motion tokens](#7-motion-tokens)
8. [Token naming map (CSS / Tailwind)](#8-token-naming-map-css--tailwind)
9. [Accessibility baselines](#9-accessibility-baselines)
10. [Approval gate](#10-approval-gate)

---

## 1. Governing principles

1. Tokens over one-offs — no magic hex/px in components once Phase 2 starts.  
2. Monograph calm — warm-neutral surfaces; one accent; photography carries chroma.  
3. Editorial hierarchy — few type roles; large rests between sections.  
4. Cards are not the default — elevation is rare.  
5. Motion follows frozen MDS ranks and budgets.  
6. Mobile-first scales — type and spacing step up, not down from desktop inventiveness.  
7. WCAG AA for text/UI contrast on default theme.

---

## 2. Options & recommendation

### A. Typography pairing

| Option | Display | Body / UI | Character | Risk |
|--------|---------|-----------|-----------|------|
| **A1 (recommended)** | **Newsreader** | **Figtree** | Editorial serif + calm geometric humanist sans | Distinct from Playfair cliché; excellent screen reading |
| A2 | Source Serif 4 | Source Sans 3 | Cohesive Adobe family; highly neutral | Safer, slightly less “signature” |
| A3 | Fraunces | Manrope | Softer, more expressive display | Can feel trendy if over-weighted |

**Recommendation: A1 — Newsreader + Figtree**  
Supports Hero diptych / Philosophy essay / ledger sections without hotel-script luxury or Inter-default SaaS.

### B. Color temperature

| Option | Ground | Ink | Accent | Character |
|--------|--------|-----|--------|-----------|
| **B1 (recommended)** | Warm stone / plaster | Deep charcoal ink | Oxidized bronze | Interior material honesty; not purple, not terracotta-cream cliché |
| B2 | Cool plaster grey | Near-black | Ink blue | More gallery/architecture; cooler desire |
| B3 | Soft ivory | Warm black | Deep olive | Greener craft signal; watch cream-cliché adjacency |

**Recommendation: B1 — warm stone + charcoal + bronze**  
Matches photography brief (warm-neutral grade) and material truth without banned purple-glow or terracotta-poster looks.

### C. Dark mode

| Option | Decision |
|--------|----------|
| **C1 (recommended)** | **v1 = single light theme only** |
| C2 | Ship light + dark together |

**Recommendation: C1** — one refined light theme done perfectly; dark deferred (matches earlier creative direction).

---

## 3. Typography system

### Families (recommended A1)

| Role | Family | CSS token | Tailwind theme key |
|------|--------|-----------|-------------------|
| Display / belief / hero lines | Newsreader | `--font-display` | `font-display` |
| Body, UI, ledgers, forms | Figtree | `--font-sans` | `font-sans` |
| Rare mono / technical | ui-monospace stack | `--font-mono` | `font-mono` |

**Load:** `font-display: swap`; subset Latin; dual family only (no third display face).

### Roles (use only these)

| Role | Token | Size (mobile → desktop) | Line-height | Letter-spacing | Weight | Font |
|------|-------|-------------------------|-------------|----------------|--------|------|
| **Display XL** | `text-display-xl` | 2.5rem → 4.5rem (40→72) | 1.05–1.1 | -0.02em | 500–600 | display |
| **Display L** | `text-display-l` | 2rem → 3rem (32→48) | 1.12 | -0.015em | 500–600 | display |
| **Display M** | `text-display-m` | 1.75rem → 2.25rem (28→36) | 1.15 | -0.01em | 500 | display |
| **Title** | `text-title` | 1.25rem → 1.5rem (20→24) | 1.25 | 0 | 600 | sans |
| **Body** | `text-body` | 1rem → 1.125rem (16→18) | 1.55–1.65 | 0 | 400 | sans |
| **Body sm** | `text-body-sm` | 0.9375rem (15) | 1.5 | 0 | 400 | sans |
| **Caption / folio** | `text-caption` | 0.75rem → 0.8125rem (12→13) | 1.4 | 0.06em | 500 | sans |
| **Index (01)** | `text-index` | 0.875rem → 1rem | 1 | 0.04em | 500 | sans |

### Hierarchy map (homepage)

| Context | Role |
|---------|------|
| Hero display (type page) | Display XL / L |
| Philosophy belief | Display L / M |
| Section framing / offer titles / why titles | Title or Display M (prefer Title for ledgers) |
| Project titles | Title |
| Body / gloss / definitions | Body |
| Inclusions / meta / address | Body sm or Caption |
| Folio labels | Caption (uppercase optional; tracking 0.06em) |
| Process / why indices | Index |

### Editorial rhythm

- Belief / hero display: **wider measure** allowed (max ~20–28ch per line for multi-line display).  
- Body / gloss: **measure 55–70ch**.  
- Ledger gloss: prefer ≤65ch.  
- Max **four** sizes on one screen whenever possible.  
- Do not bold entire paragraphs; emphasis via role change.

### Pairing rules

- Never set long paragraphs in Display.  
- Never use Display for form labels.  
- Caption folio: sentence case or small caps via tracking — avoid loud all-caps paragraphs.

---

## 4. Color & material system

### Recommended palette (B1)

| Token | Hex | Role |
|-------|-----|------|
| `--color-bg` | `#F3EFE8` | Page ground (warm stone — not pure `#F4F1EA` cream cliché stack) |
| `--color-bg-elevated` | `#FAF8F4` | Subtle elevated bands / form field wash |
| `--color-bg-inverse` | `#1C1B19` | Rare inverse strips if needed |
| `--color-ink` | `#1C1B19` | Primary text |
| `--color-ink-muted` | `#5C5852` | Secondary text, gloss support |
| `--color-ink-subtle` | `#8A847A` | Folio, placeholders, inclusions |
| `--color-line` | `#D9D2C7` | Hairlines, input borders |
| `--color-line-strong` | `#B5ADA0` | Active borders, dividers |
| `--color-accent` | `#6E5A3E` | Oxidized bronze — links/CTA focus only |
| `--color-accent-hover` | `#5A4932` | Accent hover |
| `--color-accent-muted` | `rgba(110, 90, 62, 0.12)` | Focus wash / soft selection |
| `--color-danger` | `#8F2F2F` | Form errors only |
| `--color-success` | `#3F5D45` | Form success only |

**Accent usage rule:** ≤10% of UI chrome. Photography may contain any chroma; UI stays quiet.

### Surfaces

| Surface | Token | Use |
|---------|-------|-----|
| Page | `bg` | Default |
| Type field / essay | `bg` or `bg-elevated` | Hero type page, Philosophy |
| Input | `bg-elevated` + `line` | Forms |
| Overlay dim | `ink` @ 40–50% opacity | Mobile menu backdrop |

### Material references (design language, not textures as UI chrome)

| Material | Translation |
|----------|-------------|
| Plaster | `--color-bg` |
| Stone / oak shadow | `--color-ink-muted`, lines |
| Bronze joinery | `--color-accent` |
| Soft linen highlight | `--color-bg-elevated` |

Do not ship marble/gold CSS gradients as decoration.

### Light / dark

**v1:** light theme only.  
If dark is added later: invert ground/ink; keep accent bronze adjusted for contrast; do not invent a second brand.

### Contrast targets

- `ink` on `bg` ≥ AA for body.  
- `ink-muted` on `bg` ≥ AA for secondary (verify; darken if needed).  
- Accent on `bg` for large text/UI ≥ AA; small accent text may need `ink` instead.

---

## 5. Spacing system

### Base

**4px root** (`--space-unit: 0.25rem`). Prefer multiples of 4; allow 2px only for hairline optical tweaks.

### Scale

| Token | Rem | Px | Use |
|-------|-----|----|-----|
| `space-0` | 0 | 0 | — |
| `space-1` | 0.25 | 4 | Icon gaps, optical |
| `space-2` | 0.5 | 8 | Inline compact |
| `space-3` | 0.75 | 12 | Label → control |
| `space-4` | 1 | 16 | Default inner |
| `space-5` | 1.5 | 24 | Related blocks |
| `space-6` | 2 | 32 | Folio → heading tight groups |
| `space-7` | 3 | 48 | Between ledger entries (medium) |
| `space-8` | 4 | 64 | Medium section rests |
| `space-9` | 6 | 96 | Large rests / chapter brakes |
| `space-10` | 8 | 128 | XL chapter exit (Philosophy → Projects) |
| `space-11` | 10 | 160 | Rare cinematic vertical air |

### Vertical rhythm (homepage)

| Transition | Token guidance |
|------------|----------------|
| Folio → heading | `space-3`–`space-4` (tight) |
| Belief → body (Philosophy) | `space-8`–`space-9` (long rest) |
| Between Why/Services ledger items | `space-7`–`space-8` |
| Between project exhibits | `space-9`–`space-10` |
| Section → section (default) | `space-9` |
| After Projects / before Why (brake) | `space-10` |
| Before Footer | `space-9`–`space-10` |

### Containers

| Token | Width | Use |
|-------|-------|-----|
| `container-narrow` | 36rem (576px) | Essay body measure wrapper |
| `container-text` | 42rem (672px) | Default reading |
| `container-default` | 72rem (1152px) | General content |
| `container-wide` | 90rem (1440px) | Project plates / hero band |
| `container-full` | 100% | Full-bleed media |

**Inline padding (page gutter):** `space-5` mobile → `space-7` tablet → `space-8` desktop.

### Grid

- Default: **12-column** mental grid inside `container-default` / `wide`.  
- Hero diptych: ~ **8 / 4** or **9 / 3** photo | type (photo dominant).  
- Contact: ~ **7 / 5** form | facts (or single column).  
- Gutters: `space-5`–`space-7`.  
- No bootstrap-style card rows as default.

### Breakpoints (Tailwind defaults — keep)

| Name | Min width |
|------|-----------|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

**Design steps for Phase 3:** mobile first (`base`), then `md`, then `lg+` desktop art direction.

---

## 6. Shape system

### Radius philosophy

**Mostly sharp / barely soft** — architecture, not app bubbles.

| Token | Value | Use |
|-------|-------|-----|
| `radius-none` | 0 | Plates, hero, images default |
| `radius-sm` | 2px | Inputs optional optical |
| `radius-md` | 4px | Buttons max |
| `radius-lg` | — | **Do not use** in v1 |
| `radius-full` | — | **Do not use** for buttons/chips |

### Dividers & hairlines

| Token | Value | Use |
|-------|-------|-----|
| `stroke-hairline` | 1px `color-line` | Gutter join, form borders, ledger rules |
| `stroke-strong` | 1px `color-line-strong` | Active/focus border |

Hero gutter = intentional hairline or pure abutment (no thick rules).

### Shadows & elevation

**Default: flat.** Luxury via space and type, not shadow stacks.

| Token | Value | Use |
|-------|-------|-----|
| `shadow-none` | none | Default |
| `shadow-soft` | `0 1px 2px rgba(28,27,25,0.06)` | Optional menu panel only |
| `shadow-lift` | — | **Avoid** on project plates |

No glow, no multi-layer marketing shadows.

---

## 7. Motion tokens

Maps frozen MDS → implementation values. Respect `prefers-reduced-motion: reduce` → durations ≈ 0 / opacity only.

### Duration

| Token | ms | Use |
|-------|----|-----|
| `motion.duration.instant` | 0–80 | Press, tab active |
| `motion.duration.micro` | 120–180 | Hover settle, underline |
| `motion.duration.short` | 200–280 | Menu items, focus assist |
| `motion.duration.medium` | 400–550 | Section settles, headings |
| `motion.duration.narrative` | 700–900 | Process steps, project enter |
| `motion.duration.cinematic` | 1000–1400 | Hero inhale, primary project presence |

### Easing (CSS / GSAP equivalents)

| Token | CSS | Feel |
|-------|-----|------|
| `motion.ease.standard` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default calm |
| `motion.ease.emphasize` | `cubic-bezier(0.16, 1, 0.3, 1)` | Display / plates |
| `motion.ease.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Overlays out |
| `motion.ease.spring.subtle` | small overshoot ≤1.02 scale on press only | Buttons only |

### Amplitude

| Token | Transform guidance |
|-------|-------------------|
| `amp.hair` | translate ≤4px; scale ≤1.01 |
| `amp.soft` | translate ≤12px; scale ≤1.03 |
| `amp.present` | translate ≤24px; scale ≤1.05 |
| `amp.stage` | scale ≤1.08; hero/projects only |

### Depth / parallax

| Token | Scroll factor (conceptual) |
|-------|----------------------------|
| `depth.none` | 1.0 with page |
| `depth.subtle` | ~0.9–0.95 (mobile OK) |
| `depth.standard` | ~0.8–0.9 |
| `depth.rich` | ~0.7–0.85 desktop; downgrade on mobile |

### Stagger

| Token | Interval |
|-------|----------|
| `stagger.none` | 0 |
| `stagger.tight` | 40–60ms |
| `stagger.editorial` | 80–120ms |
| `stagger.gallery` | 120–180ms (few items only) |

### Hierarchy & transition rules

- Follow MDS R0–R6 energy caps.  
- Animate opacity/transform only for storytelling.  
- Section budget: Hero high · Projects max · Process high story · Philosophy/Why/Services/Contact low · Footer none.  
- Route transitions (later): `medium` + `ease.standard` fade; no wipe theater.  
- Reduced motion: skip parallax/scale/stagger; allow ≤`short` opacity.

---

## 8. Token naming map (CSS / Tailwind)

Expose via `:root` + Tailwind v4 `@theme`:

```text
--font-display / --font-sans / --font-mono
--color-bg / --color-bg-elevated / --color-ink / --color-ink-muted /
  --color-ink-subtle / --color-line / --color-line-strong /
  --color-accent / --color-accent-hover / --color-accent-muted /
  --color-danger / --color-success
--space-1 … --space-11
--radius-sm / --radius-md
--shadow-soft
--text-display-xl … (as theme font-size keys)
```

Motion may live as CSS variables for documentation parity; GSAP can import the same ms numbers from a `motion.ts` constants file in Phase 5.

---

## 9. Accessibility baselines

- Focus visible: `accent` ring 2px or `line-strong` + offset; never remove outlines without replacement.  
- Hit targets ≥ 44×44px on mobile controls.  
- Text resize to 200% without loss of ledger meaning.  
- `prefers-reduced-motion` honored globally.  
- Error text paired with `danger`, not color alone.

---

## 10. Document control

**Phase 1 frozen.** Do not change tokens without an explicit revision request.

**Locked:** A1 typography · B1 color · C1 light-only · spacing / shape / motion tables as written.

**Next (only when requested):** Phase 2 — Component Design System.
