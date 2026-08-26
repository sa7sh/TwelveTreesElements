# Work Index Implementation Plan

> **For agentic workers:** Execute task-by-task. Steps use checkbox syntax.

**Goal:** Replace `/work` stub with A→B→C exhibition using shared `featuredProjects` data.

**Architecture:** `WorkPage` renders intro + exhibits + contact cue; reuse Featured Projects plate classes/motion; optional shared `ProjectExhibit` to avoid drift.

**Tech Stack:** Existing React · GSAP `useReveal` · design tokens · `featuredProjects`

## Global Constraints

- Spec: `docs/superpowers/specs/2026-07-28-work-index-design.md`
- Same three projects; no filters; no slug links; keep placeholders
- Verify: `npm run build`

---

### Task 1: Shared exhibit presentational piece

**Files:**
- Create: `src/components/projects/ProjectExhibit.tsx`
- Modify: `src/components/sections/FeaturedProjectsSection.tsx` (optional consume shared piece)

- [ ] Extract plate + caption markup used by homepage and Work
- [ ] Preserve homepage layout/classes exactly when refactoring

### Task 2: WorkPage exhibition

**Files:**
- Modify: `src/pages/WorkPage.tsx`

- [ ] Folio, h1, deck per spec
- [ ] Map `featuredProjects` with A→B→C gaps
- [ ] Contact TextLink → `/#contact`
- [ ] `useReveal` gallery + intro content
- [ ] `pb-nav-safe` / `pt-s10`

### Task 3: Verify

- [ ] `npm run build`
- [ ] Mark spec status Implemented
