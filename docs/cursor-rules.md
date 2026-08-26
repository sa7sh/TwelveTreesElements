# Cursor Rules — Twelve Trees Elements

## Purpose

Engineering and agent rules for this repository. Follow these when writing or reviewing code so the codebase stays minimal, performant, and consistent with the project brief.

## Table of contents

1. [Stack](#stack)
2. [Hard constraints](#hard-constraints)
3. [Source layout](#source-layout)
4. [Styling rules](#styling-rules)
5. [React & TypeScript](#react--typescript)
6. [Motion & 3D](#motion--3d)
7. [Assets](#assets)
8. [Documentation](#documentation)
9. [PR / change hygiene](#pr--change-hygiene)
10. [Open decisions](#open-decisions)

---

## Stack

- React + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- ESLint (project config)

Do not introduce alternate styling systems (CSS-in-JS, styled-components, etc.) without an ADR in [`decisions.md`](./decisions.md).

---

## Hard constraints

1. **Original design only** — no cloning Apple, Anima, or template layouts.
2. **No drive-by refactors** — change only what the task requires.
3. **No extra packages** unless explicitly approved and justified (bundle size, a11y, maintenance).
4. **No placeholder UI** in production paths (fake navbars, lorem sections, dummy cards).
5. **Performance-first, mobile-first, accessibility-first.**
6. **Explain non-obvious architectural changes** in docs or ADRs.

---

## Source layout

Target layer-based structure (create folders as needed; avoid empty nesting beyond the agreed tree):

```text
src/
├── assets/          # images, icons, videos, fonts
├── components/      # common, layout, sections, ui
├── layouts/
├── pages/
├── hooks/
├── lib/
├── utils/
├── constants/
├── data/
├── services/
├── styles/          # global CSS only (index.css)
├── types/
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

| Location | Put here | Do not put here |
|----------|----------|-----------------|
| `components/ui` | Small presentational primitives | Page-level composition |
| `components/sections` | Page sections | Global providers |
| `lib` | App/domain helpers, clients | One-off pure formatters (prefer `utils`) |
| `utils` | Pure helpers | React hooks |
| `services` | External API / I/O | UI |
| `styles` | Global CSS / tokens | Component-scoped CSS modules (unless ADR) |

---

## Styling rules

- Single global stylesheet: `src/styles/index.css`.
- Import Tailwind with `@import "tailwindcss";` only (no `tailwind.config` unless an ADR says otherwise).
- Prefer Tailwind utilities + CSS variables from the design token shell.
- Do not reintroduce Vite starter CSS (`App.css`, purple demo themes, etc.).
- No brand colors/fonts until [`design-system.md`](./design-system.md) values are approved.

---

## React & TypeScript

- Prefer clear, typed props; avoid `any`.
- Keep components focused; extract when a file’s responsibility blurs.
- Do not add `useMemo` / `useCallback` by default; follow React Compiler guidance if/when enabled.
- No routing library until routing is scoped (**TODO:** choose router when multi-page work starts).

---

## Motion & 3D

- Prefer **GSAP** for animation orchestration.
- Respect `prefers-reduced-motion` (see [`animation-guidelines.md`](./animation-guidelines.md)).
- **React Three Fiber** only when it clearly improves the product; otherwise use 2D/media.
- Do not ship decorative WebGL.

---

## Assets

- Store under `src/assets/{images,icons,videos,fonts}`.
- Optimize before commit; do not commit oversized originals if optimized copies exist under `project-assets/`.
- Prefer descriptive filenames; no `image1.png`-style names for production assets.

---

## Documentation

| When | Update |
|------|--------|
| Product intent changes | `project-brief.md` |
| Visual tokens / patterns | `design-system.md` |
| Significant tech choice | `decisions.md` |
| Phase / milestone change | `project-roadmap.md` |

Agents: read relevant docs before implementing features.

---

## PR / change hygiene

- Keep diffs scoped to the request.
- Do not commit secrets or `.env` files.
- Do not commit unless asked.
- Remove dead starter assets when cleaning foundation leftovers.

---

## Open decisions

- [ ] Path aliases (`@/`) — adopt or not
- [ ] Test runner and coverage expectations
- [ ] Commit / branch naming conventions
- [ ] When to enable React Compiler
