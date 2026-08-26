# Animation Guidelines — Twelve Trees Elements

## Purpose

Standards for motion on the Twelve Trees Elements site: when to animate, how much, which tools, and how to stay accessible and performant.

## Table of contents

1. [Philosophy](#philosophy)
2. [Tooling](#tooling)
3. [When to animate](#when-to-animate)
4. [Motion vocabulary](#motion-vocabulary)
5. [Accessibility](#accessibility)
6. [Performance](#performance)
7. [Scroll & storytelling](#scroll--storytelling)
8. [3D / R3F](#3d--r3f)
9. [Implementation checklist](#implementation-checklist)
10. [Open decisions](#open-decisions)

---

## Philosophy

- Motion is editorial: it guides attention and supports narrative.
- Prefer **minimal, elegant** motion over spectacle.
- If removing an animation does not hurt comprehension or brand feel, remove it.
- Inspiration from polished product sites is about *quality of timing*, not copying specific effects.

---

## Tooling

| Preference | Use for |
|------------|---------|
| **GSAP** (preferred) | Timeline orchestration, scroll-linked sequences, complex coordination |
| CSS / Tailwind transitions | Simple hover, focus, opacity/transform micro-interactions |
| React Three Fiber | Only if meaningful product value is proven |

**TODO:** Approve adding `gsap` (and plugins such as ScrollTrigger) when the first real motion task begins — do not install preemptively.

---

## When to animate

| Appropriate | Avoid |
|-------------|--------|
| Section entrance that clarifies hierarchy | Continuous looping decoration |
| Soft transitions between narrative beats | Parallax that harms readability |
| Focus-visible and state changes | Motion that blocks interaction |
| Material / product reveal with purpose | Autoplaying motion that ignores reduced-motion |

---

## Motion vocabulary

Keep a small shared vocabulary so timing feels intentional:

| Token (conceptual) | Duration | Easing | Notes |
|--------------------|----------|--------|-------|
| Micro | **TODO** (e.g. 150–200ms) | **TODO** | Hovers, toggles |
| Short | **TODO** (e.g. 300–450ms) | **TODO** | Entrances |
| Narrative | **TODO** | **TODO** | Scroll scenes |

**TODO:** Lock duration/easing tokens after first motion prototype.  
**TODO:** Prefer transform + opacity; avoid animating layout properties when possible.

---

## Accessibility

1. Honor `prefers-reduced-motion: reduce` — provide a static or minimally faded alternative.
2. Never convey essential information by motion alone.
3. Do not autoplay large motion sequences without a user-safe fallback.
4. Keep interactive targets stable; avoid moving click targets under the pointer/finger.

---

## Performance

- Composite-friendly properties (`transform`, `opacity`) preferred.
- Avoid animating large blur filters and heavy box-shadows on scroll.
- Tear down GSAP contexts / ScrollTriggers on unmount.
- Lazy-init heavy timelines when sections approach the viewport.
- Budget: motion must not cause sustained jank on mid-range mobile (**TODO:** define FPS/LCP budgets).

---

## Scroll & storytelling

- Scroll-driven story should remain understandable with motion disabled.
- Pinning and scrubbed timelines need clear section boundaries and content fallbacks.
- Do not trap scroll or hijack the page without an escape / reduced-motion path.

**TODO:** Decide which pages use scroll storytelling vs. static luxury layout.

---

## 3D / R3F

Use React Three Fiber only when:

1. It communicates material, space, or product truth better than video/image, **and**
2. Performance budget on target devices is met, **and**
3. An ADR in [`decisions.md`](./decisions.md) documents the choice.

Otherwise prefer high-quality photography, short video, or 2D motion.

---

## Implementation checklist

Before merging motion work:

- [ ] Purpose documented (what story/UX job does it do?)
- [ ] Reduced-motion path verified
- [ ] No layout thrash on mobile
- [ ] Cleanup on unmount
- [ ] No new dependency without approval

---

## Open decisions

- [ ] First motion library install scope (GSAP core vs. + ScrollTrigger)
- [ ] Global duration/easing tokens
- [ ] Which sections are scroll-narrative vs. static
- [ ] R3F for v1: yes / no / deferred
