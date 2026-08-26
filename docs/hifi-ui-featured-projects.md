# Phase 4 — High-Fidelity UI: Featured Projects

**Status:** Approved and frozen (Phase 4.3)  
**Depends on:** Experience Design Featured Projects (3.3 frozen) · Curatorial A→B→C · Design System · Components · Philosophy HF (4.2)  
**Goal:** Spec precise enough to implement in React without redesign.  
**Out of scope:** JSX · Work index page HF · case study pages  

**Locked:** Progressive A→B→C · plate sizes/alignment · captions off-image · motion ranks · placeholder structure.
---

## Table of contents

1. [Implementation tree](#1-implementation-tree)
2. [Surface & color](#2-surface--color)
3. [Desktop HF (`lg` / `xl`)](#3-desktop-hf-lg--xl)
4. [Tablet HF (`md`)](#4-tablet-hf-md)
5. [Mobile HF (`base`)](#5-mobile-hf-base)
6. [Exhibit specs A / B / C](#6-exhibit-specs-a--b--c)
7. [Typography specs](#7-typography-specs)
8. [Component instance specs](#8-component-instance-specs)
9. [Motion specs](#9-motion-specs)
10. [Assets](#10-assets)
11. [Placeholder content](#11-placeholder-content)
12. [Acceptance criteria](#12-acceptance-criteria)
13. [Approval gate](#13-approval-gate)

---

## 1. Implementation tree

```text
<section id="featured-projects" aria-labelledby="projects-heading">
  C20 SectionShell (wide)
    header
      C08 FolioLabel
      C11 optional deck
      <!-- visually hide or use folio as label; h2 for a11y -->
      <h2 id="projects-heading" class="sr-only">Selected work</h2>
        OR visible deck omitted and folio + sr-only h2
    article.exhibit[data-role="A"]
      a / div wrapping C15 ProjectPlate
      C14 EditorialCaption
    article.exhibit[data-role="B"]
      C15 + C14
    article.exhibit[data-role="C"]
      C15 + C14
    C06 TextLink “View all work”
</section>
```

Use `<article>` per exhibit. Plate may wrap `<Link>` when routes exist.

---

## 2. Surface & color

| Element | Token |
|---------|-------|
| Section bg | `--color-bg` `#F3EFE8` |
| Title | `--color-ink` |
| Meta | `--color-ink-muted` / `ink-subtle` |
| Folio | `ink-subtle` |
| Link | `ink` → hover `accent` |
| Image | no radius; no overlay gradient |

---

## 3. Desktop HF (`lg` / `xl`)

### Shell

| Prop | Spec |
|------|------|
| Top padding | `space-10` (from Philosophy) |
| Bottom padding | `space-10` (before Why Choose) |
| Inline | `space-8`; max `container-wide` 90rem |

### Header

| Gap | Spec |
|-----|------|
| Folio → deck | `space-3` |
| Header → Exhibit A | `space-6`–`space-7` |

Deck: one line max, Body sm, optional.

### Exhibit A (primary)

| Prop | Spec |
|------|------|
| Plate width | 75–90% of container (`xl` prefer ~85–90%) |
| Plate min-height | `70vh`–`85vh` |
| Alignment | start (left) |
| Caption | under plate; full plate width; `mt-space-4` |
| Caption layout | title then meta on same line or stacked (`gap-space-2`) |

### Exhibit B

| Prop | Spec |
|------|------|
| Top margin | `space-10` from A caption end |
| Plate width | 70–80% |
| Alignment | `margin-inline-start: auto` (right-weighted) |
| min-height | `55vh`–`65vh` |
| Caption | under; align with plate edge (end-aligned block) |

### Exhibit C

| Prop | Spec |
|------|------|
| Top margin | `space-9` from B |
| Plate width | 75–85% |
| Alignment | start |
| min-height | `60vh`–`75vh` (memorable close) |
| Caption | under |

### Footer of section

| Prop | Spec |
|------|------|
| View all | `mt-space-7`; C06 |
| Then | `space-10` → Why Choose |

**Forbidden:** CSS multi-column grid of equal tiles; Home filters.

---

## 4. Tablet HF (`md`)

Vertical filmstrip:

| Exhibit | Plate height |
|---------|----------------|
| A | `min-height: 65vh` |
| B, C | `min-height: 50vh`–`60vh` |
| Width | 100% of content (padding `space-7`) |
| Between | `space-9` |
| B alternate align | optional slight indent; default full width OK |

Captions always under, start-aligned.

---

## 5. Mobile HF (`base`)

| Prop | Spec |
|------|------|
| Padding X | `space-5` (or full-bleed plate with caption padded) |
| A height | `min-height: 60vh` |
| B/C | `min-height: 50vh` |
| Between exhibits | `space-9` |
| View all | `space-6` then bottom clearance for C02 |
| Exit | `space-10` + nav safe area |

Prefer full-bleed plates (`width: 100vw; margin-inline: calc(50% - 50vw)`) **or** inset — **recommend inset `space-5`** for monograph calm unless photo demands bleed.

No hover deepen; tap = navigation when linked.

---

## 6. Exhibit specs A / B / C

| Role | Narrative | Casting rule |
|------|-----------|--------------|
| A | Signature standard | Clearest taste; Hero-adjacent spirit |
| B | Versatility | Different typology/scale; same visual language |
| C | Emotional close | Strongest lasting plate before Why Choose |

Each data object:

```text
id, title, locationOrType, imageSrc, imageAlt, href?
```

---

## 7. Typography specs

| Element | Role | Spec |
|---------|------|------|
| Folio | caption | Figtree 500, 12–13px, tracking 0.06em, `ink-subtle` |
| Deck | body-sm | Figtree 400, `ink-muted` |
| Project title | title | Figtree 600, 20–24px, `ink` |
| Meta | caption | Figtree 500, `ink-subtle` |
| View all | body-sm link | accent underline on hover |

---

## 8. Component instance specs

### C15 ProjectPlate

- `img` width/height 100% of frame; `object-fit: cover`; `radius-none`  
- Desktop hover: scale ≤1.05 (`amp.present`), `duration.micro`–`short`, overflow hidden on frame  
- Reduced motion: no scale  
- If link: focus ring C28 on frame  

### C14 EditorialCaption

- Structure: `<h3>` title + `<p>` meta (or single p with span)  
- Never positioned over image  

### C06 View all

- Href `/work`  
- Not C04 button  

---

## 9. Motion specs

| Beat | Spec | Token |
|------|------|-------|
| A enter | opacity + scale 1.05→1 | `cinematic`/`narrative` · emphasize · R6 |
| A dwell | parallax subtle–rich | desktop `depth.rich`; mobile `subtle` |
| B/C enter | softer than A | `narrative` · R5 |
| Between | no animation in spacer | — |
| Hover | desktop only | amp.present |
| Reduced | static images; optional short fade | — |

**One active parallax plane per viewport.**

---

## 10. Assets

| Asset | Spec |
|-------|------|
| Three interiors | WebP + JPG; ≥2000px wide; same grade as Hero |
| Paths | `src/assets/images/projects/{slug}.webp` |
| Alt | Describe space honestly |

No placeholders labeled “Residential” without real names.

---

## 11. Placeholder content

| Role | Title | Meta |
|------|-------|------|
| A | `Sea-facing apartment` | `Palm Beach Road · Residential` |
| B | `Workspace, BKC` | `Bandra Kurla Complex · Commercial` |
| C | `Courtyard home` | `Navi Mumbai · Residential` |
| Folio | `Selected work` | |
| Deck | `Three rooms. One standard.` | |
| CTA | `View all work` | |

Replace with real curated projects before launch; keep A→B→C jobs.

---

## 12. Acceptance criteria

- [ ] Progressive A→B→C; not equal grid  
- [ ] Captions off-image; real titles  
- [ ] Air `space-9`/`10` between rooms  
- [ ] Max motion with restraint; reduced-motion OK  
- [ ] Energy brake into Why Choose  
- [ ] Phase 1 tokens + C08/C14/C15/C06 only  

---

## 13. Document control

**Phase 4.3 frozen.** Do not change Featured Projects HF UI specs without an explicit revision request.

**Next (only when requested):** Phase 4.4 — Why Choose high-fidelity UI.
