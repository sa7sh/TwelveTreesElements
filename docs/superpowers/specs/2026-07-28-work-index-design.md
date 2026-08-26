# Work Index Page — Design Spec

**Status:** Implemented (2026-07-28)  
**Phase:** Work page v1 (editorial index)  
**Depends on:** Routing ADR-006 · Featured Projects HF (4.3) · Design System · MDS  
**Out of scope:** Case study routes · filters · CMS · new photography (keep placeholders) · contact backend  

---

## 1. Goal

Replace the `/work` stub with a real **editorial exhibition index** that continues the homepage Featured Projects language for the same three projects—without inventing a card grid or case-study pages.

---

## 2. Locked decisions

| Decision | Choice |
|----------|--------|
| Scope | Editorial index only (brainstorm **A**) |
| Layout | Extended exhibition (brainstorm **1**) |
| Content | Same three as homepage Featured Projects (brainstorm **A**) |
| Implementation approach | Mirror homepage exhibition plate roles (approach **1**) |
| Case studies `/work/:slug` | Deferred |
| Filters | Deferred |
| Photography | Keep shared placeholders until user uploads finals |

---

## 3. Page structure

```text
AppLayout (existing chrome)
  main#main
    WorkIndex
      SectionShell (wide)
        header
          FolioLabel “Work”
          h1 “Selected interiors”
          deck (one sentence)
        article.exhibit[data-role="A"]  → plate + caption
        article.exhibit[data-role="B"]
        article.exhibit[data-role="C"]
        footer cue
          TextLink → /#contact (“Start a project” or “Contact”)
```

No “Back to home” required in the primary cue (wordmark already goes home); optional secondary TextLink to `/` is allowed but not required.

---

## 4. Content

### Intro

| Slot | Copy (v1) |
|------|-----------|
| Folio | Work |
| h1 | Selected interiors |
| Deck | Rooms composed with quiet precision — residential and commercial work in Mumbai and Navi Mumbai. |

### Exhibits

Source: shared `featuredProjects` in `src/data/home.ts` (or extract to `src/data/projects.ts` if cleaner—same objects).

| Role | Title | Meta |
|------|-------|------|
| A | Sea-facing apartment | Palm Beach Road · Residential |
| B | Workspace, BKC | Bandra Kurla Complex · Commercial |
| C | Courtyard home | Navi Mumbai · Residential |

Plates: **not** wrapped in case-study links. Images remain current placeholders with existing alt text.

### Closing cue

- Primary: TextLink `Contact` or `Tell us about your project` → `/#contact`
- No banner button stack; no fake “load more”

---

## 5. Layout & spacing (inherit Featured Projects HF)

Reuse plate geometry from `docs/hifi-ui-featured-projects.md` §3–6:

| Breakpoint | Behavior |
|------------|----------|
| Desktop | A ~85% width, min-height ~75vh; B ~75% right-aligned ~60vh; C ~80% ~65vh |
| Gaps | A→B `space-9`–`space-10`; B→C `space-9` |
| Mobile/tablet | Full-width plates; A min ~60vh; B/C ~50vh; between `space-9` |
| Page padding | Top/bottom `space-10`; mobile bottom uses `pb-nav-safe` |
| Shell | `container-wide` (90rem); gutters `s5` / `s7` / `s8` via SectionShell |
| Captions | Under plate; title (Title) + meta (Caption); never over image |
| Hover | Desktop plate scale ≤1.04–1.05; reduced-motion: none |

**Difference from homepage section:** page has a **visible h1** (not sr-only); no “View all work” link (you are already on Work).

---

## 6. Motion

| Beat | Spec |
|------|------|
| Intro | `content` / `editorial` reveal |
| Exhibits | `gallery` preset (narrative duration, soft–present amp) |
| Energy | Slightly under homepage Featured peak (R5; not a second R6 climax) |
| Reduced motion | Static final layout |

---

## 7. Implementation plan (files)

| File | Role |
|------|------|
| `src/pages/WorkPage.tsx` | Replace stub with Work index |
| `src/components/sections/WorkIndexSection.tsx` (optional extract) | Exhibition body for reuse/clarity |
| `src/data/home.ts` or `projects.ts` | Shared project list |
| Homepage Featured | Keep consuming same data; remove stub CTAs already point to `/work` |

Prefer extracting a small `ProjectExhibit` presentational block if it reduces duplication with `FeaturedProjectsSection`—**without** changing homepage layout.

---

## 8. Non-goals

- `/work/:slug`  
- Typology filters  
- Extra invented projects  
- New art direction that breaks Featured Projects laws  
- Backend / CMS  

---

## 9. Acceptance criteria

- [ ] `/work` shows folio, h1, deck, three exhibits A→B→C, contact cue  
- [ ] Same titles/meta/images as homepage Featured Projects  
- [ ] No equal card grid; no case-study links  
- [ ] Shared chrome + hash Contact works  
- [ ] Placeholders unchanged until asset swap phase  
- [ ] `npm run build` passes  

---

## 10. Approval

Conversational approval: **2026-07-28** (scope A · layout 1 · content A · approach 1).

**Please review this file.** Reply **spec approved** to proceed to the implementation plan and coding.
