# Homepage Editorial Elevation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the homepage into a project-led editorial narrative where the hero and signature project form one cinematic opening and every chapter has a distinct visual and storytelling role.

**Architecture:** Replace the current section-stack homepage with a chapter-sequenced composition driven by project imagery. Keep the existing route structure and design tokens, but reorganize data, components, and section boundaries so projects carry most of the visual weight and explanatory chapters act as intentional pauses. The `/work` route is out of scope and should continue working from shared project data without inheriting homepage-only chapter structure.

**Tech Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP · existing router/layout primitives

## Global Constraints

- Spec: `docs/superpowers/specs/2026-07-29-homepage-editorial-elevation-design.md`
- Out of scope: `/work` elevation · contact backend · SEO implementation · final photography swap implementation · case studies · CMS
- Projects are the product; portfolio work carries the emotional and visual weight
- Photography before decoration; images dominate and UI never competes with them
- Narrative over section stacking; the visitor should feel like they are moving through chapters
- No generic agency patterns: avoid cards, icon grids, repeated split layouts, fake proof markers, or over-explained corporate process
- Use the official Twelve Trees Elements logo instead of a text wordmark
- Hero + signature project must read as one continuous opening
- Philosophy is the quietest chapter
- Each project chapter must have a different composition and mood
- Process feels human, not corporate; Services feel premium, not technical; Closing chapter ends emotionally, not transactionally
- Do not commit unless the user explicitly asks

---

## File Structure

| File | Responsibility |
|------|----------------|
| `src/pages/HomePage.tsx` | Compose the new chapter order for the homepage only |
| `src/data/projects.ts` | Expand project metadata for chapter roles and mood-specific homepage rendering |
| `src/constants/site.ts` | Header/footer navigation labels and logo metadata if needed |
| `src/components/layout/SiteChrome.tsx` | Replace text wordmark with official logo treatment; preserve minimal chrome behavior |
| `src/components/sections/HeroOpeningSection.tsx` (new) | Hero + signature project continuous opening chapter |
| `src/components/sections/PhilosophyPauseSection.tsx` (new) | Quietest editorial pause with material imagery |
| `src/components/sections/ResidentialFeatureSection.tsx` (new) | Residential proof chapter with distinct composition |
| `src/components/sections/CraftMaterialsSection.tsx` (new) | Material/craft trust-building chapter |
| `src/components/sections/CommercialFeatureSection.tsx` (new) | Commercial proof chapter with distinct mood |
| `src/components/sections/ProcessNarrativeSection.tsx` (new) | Human process chapter |
| `src/components/sections/ServicesEditorialSection.tsx` (new) | Premium offer chapter |
| `src/components/sections/WhyTwelveTreesSection.tsx` (new or replace current) | Authentic trust chapter |
| `src/components/sections/ClosingChapterSection.tsx` (new) | Emotional inquiry ending |
| `src/components/projects/ProjectChapter.tsx` (new) | Shared presentational primitive for large project-led chapters |
| `src/components/common/BrandLogo.tsx` (new) | Logo component with image/SVG handling and spacing contract |
| `src/constants/motion.ts` | Extend presets for chapter-level motion where needed |
| `src/styles/index.css` | Supporting utilities for chapter spacing / masks / logo sizing only if tokens are insufficient |

This plan intentionally leaves `src/pages/WorkPage.tsx` and the existing `/work` route untouched except for shared data compatibility.

---

### Task 1: Data and brand foundations

**Files:**
- Create: `src/components/common/BrandLogo.tsx`
- Modify: `src/data/projects.ts`
- Modify: `src/constants/site.ts`
- Optional Modify: `src/data/home.ts`

**Interfaces:**
- Consumes: existing `featuredProjects`
- Produces: `BrandLogo(props: { className?: string; priority?: boolean }): JSX.Element`
- Produces: `HomepageProjectChapter = 'signature' | 'residential' | 'commercial'`
- Produces: `FeaturedProject` records expanded with homepage chapter metadata:
  - `chapter: HomepageProjectChapter`
  - `mood: 'cinematic' | 'quiet' | 'architectural'`
  - `location: string`
  - `category: 'Residential' | 'Commercial'`

- [ ] **Step 1: Read current project and logo asset locations**

Read:
- `src/data/projects.ts`
- assets directory containing the official logo

Expected: know the exact import path for the logo asset before coding.

- [ ] **Step 2: Add expanded project metadata**

Update `src/data/projects.ts` so each project object includes:

```ts
export type HomepageProjectChapter = 'signature' | 'residential' | 'commercial'

export type ProjectMood = 'cinematic' | 'quiet' | 'architectural'

export type FeaturedProject = {
  id: 'a' | 'b' | 'c'
  role: 'A' | 'B' | 'C'
  chapter: HomepageProjectChapter
  mood: ProjectMood
  title: string
  location: string
  category: 'Residential' | 'Commercial'
  meta: string
  image: string
  alt: string
}
```

Populate with:
- `a` → `signature`, `cinematic`, `Palm Beach Road`, `Residential`
- `b` → `commercial`, `architectural`, `Bandra Kurla Complex`, `Commercial`
- `c` → `residential`, `quiet`, `Navi Mumbai`, `Residential`

- [ ] **Step 3: Create `BrandLogo`**

Implement:

```tsx
import logo from '../../assets/<official-logo-file>'

type Props = {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className = '', priority = false }: Props) {
  return (
    <img
      src={logo}
      alt="Twelve Trees Elements"
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  )
}
```

- [ ] **Step 4: Update site constants for navigation-only concerns**

Keep route hrefs intact. Only add logo-related constants if needed, such as:

```ts
export const BRAND = {
  logoAlt: 'Twelve Trees Elements',
} as const
```

- [ ] **Step 5: Run typecheck**

Run: `npx tsc -b --pretty false`

Expected: no type errors from new metadata or logo component.

---

### Task 2: Shared chapter primitive for project-led sections

**Files:**
- Create: `src/components/projects/ProjectChapter.tsx`
- Optional Modify: `src/components/projects/ProjectExhibit.tsx`

**Interfaces:**
- Consumes: `FeaturedProject`
- Produces:

```ts
type ProjectChapterLayout = 'cinematic' | 'residential' | 'commercial'

type ProjectChapterProps = {
  project: FeaturedProject
  layout: ProjectChapterLayout
  headingLevel?: 'h1' | 'h2' | 'h3'
  showCta?: boolean
  className?: string
}
```

- [ ] **Step 1: Create `ProjectChapter`**

Implement a component that:
- renders one large image-led chapter
- shows title, location, category
- optionally shows a `TextLink` “View project”
- changes composition by `layout`

The component should support three layout branches:

```tsx
if (layout === 'cinematic') {
  // full-bleed / dominant opening chapter
}

if (layout === 'residential') {
  // curated exhibition rhythm; caption and image relationship differ from hero
}

// commercial
// sharper geometry and different caption placement
```

- [ ] **Step 2: Keep `/work` stable**

Do **not** replace `ProjectExhibit` in `/work` unless refactoring is trivial and preserves current rendering exactly. Homepage chapter composition and `/work` exhibition composition are separate responsibilities.

- [ ] **Step 3: Add motion hooks**

Use `useReveal<HTMLDivElement>({ preset: 'gallery' })` inside the chapter container and vary child structure by layout rather than by ad-hoc animation code.

- [ ] **Step 4: Run focused build**

Run: `npm run build`

Expected: build still passes before homepage rewiring.

---

### Task 3: Rebuild the homepage composition

**Files:**
- Modify: `src/pages/HomePage.tsx`
- Create: `src/components/sections/HeroOpeningSection.tsx`
- Create: `src/components/sections/PhilosophyPauseSection.tsx`
- Create: `src/components/sections/ResidentialFeatureSection.tsx`
- Create: `src/components/sections/CraftMaterialsSection.tsx`
- Create: `src/components/sections/CommercialFeatureSection.tsx`

**Interfaces:**
- Consumes: `featuredProjects`, `ProjectChapter`, `useHashScroll()`
- Produces homepage sequence:
  1. `HeroOpeningSection`
  2. `PhilosophyPauseSection`
  3. `ResidentialFeatureSection`
  4. `CraftMaterialsSection`
  5. `CommercialFeatureSection`

- [ ] **Step 1: Create `HeroOpeningSection`**

Implement a section that:
- uses the `signature` project from `featuredProjects`
- renders quiet chrome overlap space
- renders full-bleed or near-full-bleed image
- renders restrained editorial line/deck
- continues immediately into a second project moment below the fold

The component should own the `h1`.

- [ ] **Step 2: Create `PhilosophyPauseSection`**

Use:
- one memorable statement
- minimal copy
- material/craft image
- maximum whitespace

Do **not** reuse the prior two-column philosophy layout.

- [ ] **Step 3: Create `ResidentialFeatureSection`**

Select the project where `chapter === 'residential'`.

Render:
- image-led proof chapter
- title / location / category
- quiet “View project” cue
- layout clearly different from `HeroOpeningSection`

- [ ] **Step 4: Create `CraftMaterialsSection`**

Use:
- close-up detail image
- editorial statement about material honesty / refinement / precision
- no grid of benefits, no feature-list framing

- [ ] **Step 5: Create `CommercialFeatureSection`**

Select the project where `chapter === 'commercial'`.

Render:
- commercial mood chapter
- sharper composition and different crop logic from residential
- same restrained metadata

- [ ] **Step 6: Recompose `HomePage.tsx`**

Replace:

```tsx
<HeroSection />
<PhilosophySection />
<FeaturedProjectsSection />
<WhyChooseSection />
<ServicesSection />
<ProcessSection />
<ContactSection />
```

With:

```tsx
<HeroOpeningSection />
<PhilosophyPauseSection />
<ResidentialFeatureSection />
<CraftMaterialsSection />
<CommercialFeatureSection />
<ProcessNarrativeSection />
<ServicesEditorialSection />
<WhyTwelveTreesSection />
<ClosingChapterSection />
```

- [ ] **Step 7: Run build**

Run: `npm run build`

Expected: chapter order compiles and renders.

---

### Task 4: Reassurance, offer, trust, and closing chapters

**Files:**
- Create: `src/components/sections/ProcessNarrativeSection.tsx`
- Create: `src/components/sections/ServicesEditorialSection.tsx`
- Create: `src/components/sections/WhyTwelveTreesSection.tsx`
- Create: `src/components/sections/ClosingChapterSection.tsx`
- Optional Modify: `src/components/ui/FormField.tsx`

**Interfaces:**
- Produces final four homepage chapters with distinct roles:
  - reassurance
  - offer
  - trust
  - invitation

- [ ] **Step 1: Create `ProcessNarrativeSection`**

Render the process as calm editorial narrative, not numbered corporate steps.

Use copy structure like:

```tsx
const beats = [
  'Listening',
  'Shaping',
  'Refining',
  'Making',
  'Delivering',
] as const
```

Present them as short narrative beats with restrained copy blocks.

- [ ] **Step 2: Create `ServicesEditorialSection`**

Render the existing services as premium offerings:
- heading
- short intro
- each service in editorial rows or stacked blocks
- optional supporting image/crop

Do not use cards, icons, or boxed feature grids.

- [ ] **Step 3: Create `WhyTwelveTreesSection`**

Use typography-led trust framing around:
- real projects
- craftsmanship
- execution quality
- communication clarity
- attention to detail
- timeless design

Do not show statistics, awards, client logos, or testimonials.

- [ ] **Step 4: Create `ClosingChapterSection`**

Move the existing form into a closing chapter with:
- large editorial heading
- more whitespace
- elegant form
- minimal contact information

The goal is inspiration + invitation, not “contact us today.”

- [ ] **Step 5: Run build**

Run: `npm run build`

Expected: final four chapters compile and the contact form still renders.

---

### Task 5: Chrome, motion, and polish verification

**Files:**
- Modify: `src/components/layout/SiteChrome.tsx`
- Modify: `src/constants/motion.ts`
- Modify: `src/styles/index.css`
- Optional Modify: section files from Tasks 3–4

**Interfaces:**
- Consumes: `BrandLogo`, chapter components, motion presets
- Produces:
  - logo-based chrome
  - transparent-over-opening nav
  - solid-on-scroll nav
  - chapter-appropriate motion

- [ ] **Step 1: Replace text wordmark with `BrandLogo`**

In `SiteChrome.tsx`, swap the text label for the logo component while preserving route behavior.

- [ ] **Step 2: Tune chrome**

Keep:
- minimal links
- transparent over hero opening
- solid background while scrolling
- restrained hover states

Do not let the header dominate the page.

- [ ] **Step 3: Extend motion presets only if required**

If the current `quiet`, `content`, `editorial`, `gallery` presets are insufficient, add chapter-safe variants such as:

```ts
opening: { ... }
pause: { ... }
closing: { ... }
```

Only add tokens that are used immediately by homepage chapters.

- [ ] **Step 4: Add only necessary CSS utilities**

Allow:
- chapter spacing helpers
- logo sizing helpers
- mask/overflow helpers

Avoid broad CSS that reintroduces generic section styling.

- [ ] **Step 5: Verify**

Run:

```bash
npm run lint
npm run build
```

Expected:
- ESLint clean
- build passes

- [ ] **Step 6: Manual checklist**

Confirm:
- projects feel like the backbone of the page
- hero and signature project read as one sequence
- philosophy is the quietest moment
- residential and commercial projects feel different
- services are not cardified
- process is human, not corporate
- closing chapter feels emotional

---

## Self-review

### Spec coverage

- Narrative order: Task 3
- Hero + signature-project opening: Task 3
- Philosophy quiet pause: Task 3
- Residential + commercial distinction: Task 3
- Craft/materials trust: Task 3
- Process / Services / Why / Closing: Task 4
- Logo + chrome rules: Task 5
- Motion / polish / verification: Task 5

No spec gaps found.

### Placeholder scan

- No `TODO`, `TBD`, or “similar to previous task” placeholders remain.
- Every task names exact files and concrete outputs.

### Type consistency

- Shared project typing is introduced in Task 1 and consumed in Tasks 2–3.
- `BrandLogo` interface is defined before chrome changes in Task 5.
- New section names match the `HomePage.tsx` composition task exactly.

