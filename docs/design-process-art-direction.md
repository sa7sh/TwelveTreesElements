# Design Process — Art Direction

**Status:** Approved and frozen  
**Section order:** 6 of 8 (after Services, before Contact CTA)  
**Motion budget (MDS):** High (story) — guided narrative; R4–R6 for step progression; not flashy  
**Laws:** Project Vision · Creative Direction · Motion Design System · Hero · Brand Philosophy · Featured Projects · Why Choose · Services (frozen)

Art direction only. No UI, no code, no implementation.

**Narrative equation**

| Chapter | Role |
|---------|------|
| Services | Offer |
| **Design Process** | **Path** |
| Contact CTA | Invitation |

---

## Table of contents

1. [Role in the monograph](#1-role-in-the-monograph)
2. [Reading / watching experience](#2-reading--watching-experience)
3. [Process architecture](#3-process-architecture)
4. [What exactly the visitor sees](#4-what-exactly-the-visitor-sees)
5. [Typography and step composition](#5-typography-and-step-composition)
6. [Visual / material support](#6-visual--material-support)
7. [Motion experience](#7-motion-experience)
8. [Mobile composition](#8-mobile-composition)
9. [Writing direction](#9-writing-direction)
10. [Emotional transition](#10-emotional-transition)
11. [Signature moment](#11-signature-moment)
12. [Critical review](#12-critical-review)
13. [Path test](#13-path-test)
14. [Sketch checklist](#14-sketch-checklist)

---

## 1. Role in the monograph

Design Process is the **path chapter**: *If I engage, what happens next?*

- Services named **what** you can hire.  
- Process shows **how work progresses** — Concept → Design → Development — as a guided story, not three static cards.  
- Contact CTA (next) invites the first conversation.

**What this section is not**

- Not another service menu  
- Not a timeline gantt or fake “week 1–12” unless real and approved later  
- Not icon-in-circle WordPress process  
- Not a second Why Choose (Clarity already covered trust in process; this shows the **sequence**)

**Why React + GSAP earn their place here**

This is one of the homepage’s **authored story** peaks (alongside Hero entrance and Selected Work depth). Motion guides attention through steps. Templates only fade-up three equal boxes.

---

## 2. Reading / watching experience

### Entering from Services

Offer ledger ends in air. Process begins with a sense of **journey** — indices and progression matter more than a dense menu.

### Dual mode

Visitors both **read** short step copy and **follow** a visual/motion sequence. Neither mode alone is enough: motion without copy is vague; copy without progression feels like Services again.

### Eye / attention path

1. Folio (“How we work” / “Process”)  
2. One framing line — journey, not slogan  
3. **`01` Concept** — number lands → title → gloss; optional quiet visual cue  
4. Progression cue (spatial or scroll) toward **`02` Design**  
5. **`03` Development**  
6. Exit air → Contact CTA  

### Natural dwell

**About 20–35 seconds** with motion; ~15–25s reduced-motion static stack.

### Emotional slowdown vs Selected Work

Selected Work was desire (images). Process is **reassurance** (order). Motion is narrative, not spectacle — calm guidance after commercial offers.

### Experience entry → exit

1. Orient — there is a clear path.  
2. Walk Concept — listen & define.  
3. Walk Design — see it specified.  
4. Walk Development — delivered with control.  
5. Feel ready to enquire — path demystified.

---

## 3. Process architecture

### Exactly three steps (locked)

From real business content — do not invent a fourth decorative step.

| Step | Name | Job | Client fear it reduces |
|------|------|-----|------------------------|
| **01** | **Concept** | Understand needs, lifestyle, aspirations → personalized direction | “They won’t listen” |
| **02** | **Design** | 2D/3D, material boards, visualizations | “I won’t see it before it’s built” |
| **03** | **Development** | Project management + on-site execution — precision, time, quality | “Site will be chaos” |

### Non-overlap

| Step | Owns | Must not steal |
|------|------|----------------|
| Concept | Discovery, intent, brief | Finished detailing / site execution |
| Design | Drawings, boards, viz | Only verbal dreaming / only construction |
| Development | Delivery, coordination, quality on site | Replacing Concept listening |

### Relationship to Why Choose · Clarity

Clarity = *we communicate and structure*.  
Process = *here is the sequence those structures follow*.  
Do not re-list Craft/Fit/Clarity as steps.

---

## 4. What exactly the visitor sees?

### Desktop — recommended composition: **Horizontal narrative spine**

A single horizontal (or gently diagonal) **journey line** across the section — typographic and spatial, not a clip-art arrow.

- Three stations along the spine: `01` `02` `03`  
- At each station: title + one gloss (2–3 lines max)  
- Active station feels slightly more present (type weight / plane); others quieter until reached via scroll  
- Generous vertical padding; monograph outer margins  

**Alternative (also on-brand): Vertical chapter stack**  
Three full-width step chapters stacked with large rests — stronger on mobile parity; slightly less “journey diagram,” more “three essays.” Acceptable if horizontal spine risks template arrows.

**Recommendation:** Horizontal spine on desktop **recomposed to vertical chapters on mobile** (same content, different geometry).

### Reject

Equal three icon cards in a row · chevron factories · numbered circles with stock glyphs · progress bars that gamify  

### Whitespace

Large rests before first step and after Development. Between steps: enough air to feel rooms of a journey, not a cramped infographic.

---

## 5. Typography and step composition

### Hierarchy per step

```text
01
Concept
Short gloss (one idea).
```

### Section chrome

- Folio whisper  
- Optional frame: one line (“From first conversation to finished space”) — concrete, not “seamless excellence”  

### Numbers

Engraved, precise — lead the story (MDS). Appear slightly before title in motion. Not countdown animation. Not huge poster numerals covering photography.

### Alignment

- Desktop spine: numbers on a shared baseline or rail; titles hang from the rail with consistent offset.  
- Gloss under title; measure comfortable; no paragraph essays.  
- Do not put step titles as overlays on big room photos.

---

## 6. Visual / material support

**Default: typography + spatial spine only.**  

Optional (editorial, not decorative):

- One quiet material or drawing-adjacent cue per step (e.g. pencil/plan texture for Design; site-light material for Development) — **tiny**, caption-scale, same grade as monograph.  
- Or abstract plane shifts (tonal) — no icons.

**No** portfolio room plates (Selected Work owns those).  
**No** team photos.  
**No** clip-art process icons.

---

## 7. Motion experience

**Highest story budget on the homepage after Selected Work’s image peak** — still restrained.

| Moment | Experience |
|--------|------------|
| Approach | Calm lift from Services; folio settles |
| Step enter | Number → title → gloss (`stagger.editorial`, `duration.narrative`) |
| Scroll-linked (preferred) | As user scrolls, focus moves 01 → 02 → 03; outgoing step softens; incoming step clarifies — **guided**, not hijacked |
| Rail/spine | Subtle draw or emphasis travel along path (`amp.soft`–`present`) |
| Dwell | Readable freeze on active step |
| Exit | Resolve on 03; long rest into CTA |

**Pinning:** Optional light hold per step only if it improves comprehension; default free scroll with choreography. Never trap scroll without reduced-motion escape.

**Reduced motion:** Static vertical stack of three complete steps; no scrubbed progression; opacity instant.

**Mobile:** Prefer vertical chapter reveals; shorten or drop horizontal rail animation; keep stagger soft.

**Budget ethics:** One primary motion idea — **step progression**. No simultaneous parallax circus.

---

## 8. Mobile composition

```text
Folio → frame →
01 Concept + gloss  → rest →
02 Design + gloss   → rest →
03 Development + gloss → exit rest
```

Full-width chapters. No horizontal scroll trap. Large tap-friendly spacing if steps ever link (default: not links).

---

## 9. Writing direction

### Voice

Reassuring, concrete, sequential. Principal explaining the path.

### Principles

1. **One job per step** — match architecture table above.  
2. **Observable verbs** — understand, draw, board, visualize, manage, execute.  
3. **No seamless/synergy/journey fluff** without meaning.  
4. **Short gloss** — one to two sentences max.  
5. **No week-by-week fiction** unless real.  
6. **No overlap with Services titles** — don’t rename Turnkey as a process step.  
7. **Swap-name test** on glosses.  
8. **Fear test** — each step should quietly reduce a real client fear (§3).

### Content intent (not locked final copy)

| Step | Gloss direction |
|------|-----------------|
| Concept | Listen to life and aspirations; form a direction together |
| Design | Make it visible and material — plans, boards, viz |
| Development | Coordinate and deliver on site with quality and time discipline |

---

## 10. Emotional transition

### After Services

*I know how I could hire them.*

### After Process

*I know what will happen if I do — in order.*

Anxiety about chaos drops; readiness to talk rises.

### Into Contact CTA

Inevitable: *I’m ready for the first conversation.*  
CTA should feel like the next sentence after Development — invitation, not a sudden sales wall.

---

## 11. Signature moment

Watching **01 → 02 → 03** unfold as a calm, authored progression — the opposite of three dead cards.

Visitor remembers: *They made the path feel clear.*

---

## 12. Critical review

| Risk | Prevention |
|------|------------|
| WP icon process row | No icons; spine or vertical chapters; motion progression |
| Infographic template | No clip-art arrows; typographic rail |
| Gamified onboarding | No fake progress %, no playful bounce |
| Services reprise | Products ≠ steps |
| Why Choose reprise | Don’t restated Craft/Fit/Clarity as 01–03 |
| Scroll hijack / Awwwards cliché | Free scroll default; reduced-motion static; restraint |
| Essay bloat | Gloss length capped |

---

## 13. Path test

Visitor thinks:

> **“I know what happens next if I work with them.”**

Not only: “They have a process.”

**Stress tests**

1. **Order test** — Concept/Design/Development meanings stay distinct if shuffled? If not distinct, fail.  
2. **Card test** — If three equal cards improve it, fail art direction.  
3. **Services bleed** — Step titles sound like product names? Fail.  
4. **Fear test** — Each step reduces a named fear?  
5. **Motion purpose test** — If motion removed (reduced-motion), story still clear? Must pass.  
6. **Swap-name test** on glosses.

---

## 14. Sketch checklist

- [ ] Path after Offer, before Invitation  
- [ ] Exactly 01 Concept · 02 Design · 03 Development  
- [ ] Story composition (spine desktop / chapters mobile) — not icon cards  
- [ ] Short glosses; no essay; no fake timelines  
- [ ] High story motion with restraint; reduced-motion static stack  
- [ ] Type-led; optional tiny cues only; no portfolio plates  
- [ ] Clear rest into Contact CTA  

---

## Freeze principles

1. **Path after Offer, before Invitation** — never reorder on the homepage spine.  
2. **Exactly three steps: Concept · Design · Development** — no fourth decorative step.  
3. **Story composition** — desktop spine / mobile chapters; never icon-card process rows.  
4. **Type-led** — no portfolio plates; no clip-art arrows; no gamified progress.  
5. **Short glosses** — one job per step; reduce named client fears.  
6. **High story motion with restraint** — progression 01→02→03; free scroll default.  
7. **Reduced motion = complete static stack** — story must work without choreography.  
8. **No Services or Why Choose bleed** — products ≠ steps; Craft/Fit/Clarity ≠ 01–03.  
9. **Large rest into Contact CTA.**

---

## Document control

**Frozen.** Do not reinterpret without an explicit decision to reopen.

**Next:** Contact CTA art direction (then Footer).
