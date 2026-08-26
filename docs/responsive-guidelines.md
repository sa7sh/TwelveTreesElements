# Responsive Guidelines — Twelve Trees Elements

## Purpose

Mobile-first layout and breakpoint rules so the site stays elegant and usable across devices without desktop-only thinking.

## Table of contents

1. [Principles](#principles)
2. [Breakpoint strategy](#breakpoint-strategy)
3. [Layout rules](#layout-rules)
4. [Typography & touch](#typography--touch)
5. [Media](#media)
6. [Navigation](#navigation)
7. [Testing matrix](#testing-matrix)
8. [Open decisions](#open-decisions)

---

## Principles

1. **Mobile-first** — Base styles target small viewports; enhance upward with Tailwind breakpoints.
2. **One composition** — Primary marketing viewports should read as a single clear composition, not a dashboard.
3. **Content priority** — If something does not earn space on small screens, reconsider it on large screens too.
4. **No horizontal scroll** caused by layout (except intentional carousels with accessible controls).

---

## Breakpoint strategy

Use Tailwind’s default breakpoint scale unless an ADR changes it:

| Prefix | Min width | Typical use |
|--------|-----------|-------------|
| (base) | 0 | Phones — default |
| `sm` | 640px | Large phones / small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Wide monitors |

**TODO:** Confirm whether a custom `max-width` container token is needed beyond Tailwind defaults.  
**TODO:** Document any project-specific breakpoint if design requires it.

---

## Layout rules

| Rule | Guidance |
|------|----------|
| Containers | Consistent horizontal padding on base; widen padding at `md`/`lg` |
| Grids | Single column by default; introduce multi-column only when content warrants |
| Sections | One purpose, one headline, short support copy |
| Hero | Full-bleed visual plane preferred for promotional surfaces; avoid inset “card” heroes unless required |
| Density | Prefer breathing room over packing stats/chips into the first viewport |

**TODO:** Lock container max-width(s) and section spacing scale with the design system.

---

## Typography & touch

- Scale type up at larger breakpoints; do not rely on tiny desktop sizes as the mobile default.
- Maintain readable line lengths on large screens (avoid full-bleed paragraphs at `xl+`).
- Touch targets: minimum **44×44px** interactive area where practical.
- Ensure focus states remain visible at all breakpoints.

**TODO:** Align type scale steps with [`design-system.md`](./design-system.md).

---

## Media

- Serve appropriately sized images per viewport (srcset / responsive assets when implemented).
- Prefer `aspect-ratio` or reserved space to reduce CLS.
- Videos: no unexpected sound; provide poster and reduced-motion fallback.
- Avoid fixed desktop crop assumptions that clip critical subject matter on mobile.

---

## Navigation

**TODO:** Decide mobile nav pattern (e.g. disclosure menu, full-screen overlay) when header work begins.

Requirements when implemented:

- Keyboard accessible
- Focus trap only when appropriate (modals/overlays), with Escape to close
- No reliance on hover alone

---

## Testing matrix

Verify major layouts against at least:

| Device class | Example widths |
|--------------|----------------|
| Small phone | 360–390 |
| Large phone | 414–430 |
| Tablet | 768–834 |
| Laptop | 1280–1440 |
| Wide | 1536+ |

Also check: landscape phone, browser zoom 150%, and dynamic toolbars on iOS Safari.

**TODO:** Add project-specific devices once analytics / client devices are known.

---

## Open decisions

- [ ] Final container widths and section spacing
- [ ] Mobile navigation pattern
- [ ] Whether `2xl` designs differ meaningfully from `xl`
- [ ] Safe-area insets for notched devices (if immersive full-bleed UI ships)
