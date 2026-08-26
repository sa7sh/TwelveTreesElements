# Motion Design System — Twelve Trees Elements

**Status:** Approved and frozen  
**Audience:** Creative, UX, engineering  
**Scope:** Animation and interaction philosophy for the entire site  
**Out of scope:** Code, libraries, millisecond recipes, implementation details (tokens remain named and qualitative)

This document is the animation blueprint. No section UI work begins until it is approved. Hero motion concepts come only after approval. After approval, this document is frozen.

---

## Table of contents

1. [Motion Philosophy](#1-motion-philosophy)
2. [Scroll Language](#2-scroll-language)
3. [Layer System](#3-layer-system)
4. [Image Motion](#4-image-motion)
5. [Typography Motion](#5-typography-motion)
6. [Section Transitions](#6-section-transitions)
7. [Project Showcase Motion](#7-project-showcase-motion)
8. [Hero Motion](#8-hero-motion)
9. [Navigation Motion](#9-navigation-motion)
10. [Hover Language](#10-hover-language)
11. [Micro Interactions](#11-micro-interactions)
12. [Mobile Motion](#12-mobile-motion)
13. [Performance Philosophy](#13-performance-philosophy)
14. [Accessibility (Reduced Motion)](#14-accessibility-reduced-motion)
15. [Motion Principles](#15-motion-principles-project-rules)
16. [Motion Tokens](#16-motion-tokens)
17. [Interaction Hierarchy](#17-interaction-hierarchy)
18. [Animation Budget](#18-animation-budget)
19. [Visual Rhythm](#19-visual-rhythm)
20. [Negative Space Philosophy](#20-negative-space-philosophy)
21. [Loading Experience](#21-loading-experience)
22. [Experience Principles](#22-experience-principles)

---

## 1. Motion Philosophy

### How motion should feel

Motion on Twelve Trees Elements should feel like **moving through a calm interior**: measured footsteps, shifting light, materials revealing themselves slowly. Never like a showreel, never like a game, never like a marketing template “wow” pack.

**Emotional targets**

| Emotion | How motion contributes |
|---------|------------------------|
| **Trust** | Predictable easing; nothing jumps without cause |
| **Desire** | Images deepen and clarify; work feels tangible |
| **Clarity** | Motion points to what matters next |
| **Calm** | Low amplitude; long enough to read, short enough to stay refined |
| **Craft** | Timing feels deliberate — “someone tuned this” |

### Restraint

Restraint is the luxury signal.

- Prefer **one strong motion idea per section** over many competing effects.
- If removing an animation does not hurt story, hierarchy, usability, or emotion — **remove it**.
- Silence between motions is part of the composition (like negative space in a room).

### What users should subconsciously experience

- “This studio is precise.”
- “Scrolling feels expensive.”
- “I’m being guided, not entertained.”
- “The work is the hero; the interface is quiet.”

### Why this justifies React + GSAP

WordPress themes sell preset entrance packs. We need **authored scroll storytelling**, layered depth, and shared motion language across routes — experiences that feel impossible inside a generic template. Motion is not decoration; it is part of the product.

---

## 2. Scroll Language

### Overall character

Scrolling should feel **cinematic and editorial** — closer to turning pages in a luxury architecture monograph than to jumping between landing-page modules.

Blend of:

- **Architectural** — stable structure, clear planes, deliberate thresholds between rooms (sections)
- **Magazine-like** — pacing, image/text relationships, pause for absorption
- **Gallery-like** — when projects are on stage, the scroll becomes a walk through exhibits
- **Not** mechanical snapping unless a specific beat truly needs a held frame (use sparingly)

### Rhythm

Think in **phrases**, not continuous noise:

1. **Approach** — section enters awareness (soft reveal)
2. **Settle** — content becomes readable; motion calms
3. **Deepen** — while the user remains, depth layers continue subtly (parallax / scale)
4. **Release** — section yields to the next with air and overlap, not a hard cut

**Tempo:** Adagio, not allegro. Luxury interiors aren’t rushed; neither is the scroll.

**Cadence across the homepage spine**

| Beat | Scroll energy |
|------|----------------|
| Hero | Immersive hold; entrance then gentle living depth |
| Brand Philosophy | Quieter; typographic pacing |
| Featured Projects | Highest emotional / depth energy |
| Why Choose | Moderate; clarity over spectacle |
| Services | Low motion; readability first |
| Design Process | Narrative / guided — strongest *story* motion |
| Contact CTA | Soft resolve; invitation, not climax |
| Footer | Static utility |

### Why better than WordPress

Template scroll = repeated fade-ups. Our scroll language **changes character by narrative beat**, creating memory and hierarchy templates cannot express.

---

## 3. Layer System

Depth is a designed system, not accidental overlap.

### Planes (from back to front)

| Layer | Role | Motion relative to scroll |
|-------|------|---------------------------|
| **L0 — Atmosphere** | Tonal ground, soft gradients, environmental wash | Slowest or nearly fixed; sets mood |
| **L1 — Environment imagery** | Large spatial photos, room contexts | Gentle parallax; moves slower than content |
| **L2 — Featured media** | Primary project/hero images | Independent drift/scale; hero of depth |
| **L3 — Structural content** | Columns, text blocks, lists | Stable; moves with scroll document flow |
| **L4 — Typography accents** | Display lines, step numbers | Slight delay or lag vs L3 (editorial reveal) |
| **L5 — Interactive chrome** | Nav, bottom bar, buttons, cursors | Fixed or sticky; micro-motion only on state change |
| **L6 — Overlays** | Menus, modals | Own entrance/exit language; dim L0–L4 beneath |

### Relative motion rules

- **Back layers move less** (or opposite direction slightly) → perceived depth.
- **Images may decouple from text** — text stays legible; images breathe.
- **Chrome never parallaxes** with content — navigation must feel trustworthy.
- **Decorative elements** (if any) stay quieter than photography; prefer none.

### Floating / scaling cards

“Floating cards” means **planes with soft elevation and gentle scale under scroll**, not template card grids with shadows. Use depth for featured project frames and process beats — not for every content block.

### Why this matters

Layered planes create the Livspace-*feeling* of depth (quality reference only) while remaining original and architectural. WordPress stacks flat modules; we compose **visual z-space**.

---

## 4. Image Motion

Photography is the product. Motion must honor materials and space.

### Philosophy

Images should feel **alive but respectful** — like light changing in a room, not like stickers sliding on glass.

### Allowed behaviors (conceptual)

| Behavior | Intent | Guidance |
|----------|--------|----------|
| **Reveal** | Mask, wipe, or opacity+soft rise into presence | Primary entrance language |
| **Parallax** | Depth vs surrounding text/planes | Subtle; never disorienting |
| **Scale** | Slow push-in or settle from slightly overscale | Cinematic; very small range |
| **Float** | Tiny positional drift on a plane | Ambient, not bobbing |
| **Crop drift** | Focal point shifts slowly within frame | Gallery intimacy |
| **Hover deepen** (desktop) | Soft zoom or light plane lift | Desire without clickbait |

### Discouraged

- Aggressive tilt / 3D perspective flips
- Spinning or elastic bounce
- Constant looping Ken Burns on every image
- Motion that crops out the subject’s meaning

### Project images specifically

- Enter with **presence** (reveal + slight scale settle).
- While in view, maintain **quiet depth** (parallax / micro-scale).
- On engage (hover/focus), **intensify slightly** — never shout.
- On leave, release calmly; no whip-pan exits.

### Why luxury / why not WP

Stock theme “zoom on hover” is generic. Our image language is **sectional**: hero images live differently from service accents; project images carry the emotional peak.

---

## 5. Typography Motion

Type motion supports reading order — it does not perform.

### Headings (display)

- Arrive with **authority**: soft fade + minimal rise, or line-mask reveal.
- Prefer **whole phrase cohesion** over letter scrambling or chaotic word storms.
- Once settled, remain still (living parallax belongs to images, not body titles).

### Paragraphs

- Appear **after** or **with** the heading settle — slightly lower energy.
- Short blocks may fade as a unit; long blocks should not animate line-by-line endlessly.

### Quotes (if used later)

- Treated as editorial artifacts: slower reveal, more air, no bounce.

### Numbers (process steps 01 / 02 / 03)

- Numbers can lead the story — appear slightly before supporting copy.
- Feel engraved / precise, not countdown-gamified.
- No fake counting animations unless metrics are real and approved.

### CTA text

- Stable and clear; motion is on the **control** (button/link), not dancing label text.
- Focus/hover states carry the interaction, not perpetual CTA shimmer.

### Reveal pattern summary

**Hierarchy of energy:** Display > Numbers > Body > Captions > CTA labels (nearly static).

### Why

Luxury brands don’t juggle headlines. WordPress often animates every H2 identically; we **rank typographic motion by importance**.

---

## 6. Section Transitions

### Experience goal

Moving between homepage beats should feel like **passing through connected rooms** — shared air, soft thresholds — not like separate landing blocks dropped on a conveyor.

### Overlap & spacing

- Sections breathe with **generous spatial pauses** (spacing is part of motion).
- Allow **soft overlap in perception**: outgoing section still calming while the next begins its approach — without unreadable stacking.
- Avoid hard theatrical wipes between every section.

### Momentum

- Scroll momentum stays natural to the device; we choreograph **content response**, not fake scroll hijacking by default.
- Full-page snap only if a future approved beat truly needs a held “room”; default is free scroll with cinematic response.

### Continuity devices (conceptual)

- Recurring easing family across sections
- Shared reveal vocabulary (so the site feels one-voiced)
- Changing **intensity** by narrative role (Projects high, Services low)

### Why better than WP

Elementor sections start/stop with the same fade. Our transitions vary **intensity and overlap** with the story spine.

---

## 7. Project Showcase Motion

**Emotional center of the site.** Motion here may be richer; elsewhere stays quieter.

### How projects enter

- Not a uniform card grid pop-in.
- Prefer **progressive exhibition**: one primary frame establishes taste; supporting works arrive as the user continues — layered, not simultaneous clutter.
- Entrances prioritize **image presence**, then meta (name, place, typology).

### How users browse

- **Home:** curated sequence — scroll as gallery walk; optional desktop hover deepen.
- **Work index (later):** typographic filters; grid may exist but motion still editorial (staggered planes, not identical tile pops).
- **Case study (later):** scroll storytelling — image, caption, image — with depth between frames.

### Depth while browsing

- Project frames occupy **L2** with parallax/scale.
- Captions stay **L3/L4** — readable, slightly deferred.
- Adjacent projects can sit on slightly different planes so the set feels dimensional.

### Scroll feel in this zone

- Slow enough to savor materials.
- Cinematic progression; user should feel “I’m inside the portfolio,” not “I’m scanning thumbnails.”

### Beyond traditional cards

Allowed metaphors: suspended frames, overlapping plates, full-bleed chapters, asymmetric editorial locks.  
Forbidden metaphors: equal icon-cards, colored overlays with bounce, carousel circus.

### Why this justifies the rebuild

A template portfolio cannot stage **taste**. Immersive project motion is a primary reason GSAP + React exist on this project.

---

## 8. Hero Motion

### Experience only (no implementation)

The hero is the **first room**. It must communicate premium quality before a word of services is read.

**Entrance**

- The page should feel like it **inhales**: atmosphere present, then image and type resolve into clarity.
- Typography and imagery may arrive on **slightly different beats** (layered, not simultaneous slap).
- CTA appears last among hero elements — invitation after impression.

**While dwelling / scrolling the hero**

- The composition stays alive with **very subtle depth** (image plane vs type plane).
- No looping spectacle; no slider fatigue.
- As the user leaves the hero, energy **hands off** to Brand Philosophy — soft release, not a cliff.

**Emotional job**

- “I am in capable hands.”
- “This is a studio, not a theme.”

**What it must not feel like**

- A normal banner
- A video that traps attention
- A particle / 3D flex demo (R3F only if later proven necessary)

---

## 9. Navigation Motion

Navigation motion builds **confidence**. Chrome is L5 — stable, precise, never parallax-drunk.

### Desktop

- Header may **subtly change state** on scroll (e.g. denser bar, quieter backdrop) without morphing theatrically.
- Link hover: refined underline or weight shift — milliseconds of polish, not slides from off-canvas.
- Active route: clear, calm indication.

### Mobile — top chrome

- Minimal; defer primary wayfinding to bottom nav where approved.
- Menu trigger feedback: immediate, tactile, small scale/opacity change.

### Sticky bottom navigation

- Present, thumb-reachable, visually quiet — **utility, not a second hero**.
- Show/hide or compress only if it serves reading long galleries; prefer predictable presence.
- Active item: soft emphasis (tone/weight), no bouncing icons.
- Safe-area aware: motion must not fight home-indicator insets.

### Menu overlay

- Feels like a **drawn curtain or raised plan** — deliberate cover of the page.
- Content beneath dims; focus moves into the menu.
- Links may cascade gently; keep cascade short.
- Close: reverse of open; Escape/back feels instant and calm.

### State transitions

| State | Feel |
|-------|------|
| Rest | Invisible competence |
| Hover/focus | Clear affordance |
| Active | Quiet certainty |
| Opening overlay | Intentional cover |
| Closing overlay | Clean restore of place |

### Why not WP / Livspace-copy

We take Livspace’s lesson (**thumb-first utility**) and express it in **Twelve Trees’ calm architectural voice** — original chrome, not app-clone visuals.

---

## 10. Hover Language

Hover exists primarily for **pointer devices**. Touch uses press/focus analogues (see Mobile).

### Shared hover feel

- **Soft confirmation**, not surprise
- Small amplitude
- Fast enough to feel responsive; eased enough to feel expensive
- Reversible — leaving restores peace immediately

### By element

| Element | Hover philosophy |
|---------|------------------|
| **Buttons** | Slight lift in presence (tone, border, or micro-scale); no neon glow |
| **Text links** | Underline grows/opacity; color shift restrained |
| **Images** | Deepen crop or soft scale; caption may clarify |
| **Project frames** | Strongest allowed hover — desire |
| **“Cards” / planes** | Elevate plane slightly if the object is interactive; static content does not fake hover |
| **Icons** | Minimal; prefer stroke/opacity over spin |
| **Inputs** | Border/background clarity; calm focus ring |

### Why

Hover is where craft shows on desktop. Template hovers are loud and identical; ours are **ranked** (projects > buttons > links > chrome).

---

## 11. Micro Interactions

Subtle moments that accumulate into “handcrafted”:

| Moment | Intended feel |
|--------|----------------|
| **Button press** | Immediate depress / confirm; release settles |
| **Image hover** | Desire; deepen |
| **Form focus** | Field awakens; label remains clear |
| **Form error** | Honest, still; no shake spam |
| **Form success** | Brief calm confirmation |
| **Menu open/close** | Covered / restored |
| **Bottom nav tap** | Instant active state; light feedback |
| **Filter change** (Work) | Content reflows with short crossfade/stagger |
| **Scroll indicator** (if used) | Hint, then retire — never nag |
| **Section progress** (optional, Process) | Orientation, not gamification |
| **Route change** | Soft continuity between pages — monograph turn |
| **Lazy image settle** | Fade to sharpness; no layout jump |
| **External link / tel:** | Same language as internal buttons |
| **Disabled controls** | No teasing motion |

Loading states: prefer **skeleton or quiet opacity** over spinners that feel SaaS-generic — if a spinner is needed, keep it minimal and brand-toned.

---

## 12. Mobile Motion

### Principles

- **Designed for touch**, not “desktop motion minus hover.”
- Prefer **scroll-linked depth** that survives touch (parallax/scale/reveal).
- Replace hover with **tap clarity** and well-timed entrances.

### Scrolling on mobile

- Still cinematic, but **amplitude reduced**.
- Avoid heavy multi-layer parallax that causes jank or nausea.
- Momentum scrolling remains native-feeling; choreography responds to position.

### Depth on mobile

- **Keep depth**, simplify layers: e.g. emphasize L1/L2 image depth + stable text; reduce decorative float.
- Sticky bottom nav stays motion-quiet and thumb-true.

### What to simplify

- Complex hover-only flourishes → omit
- Long pinned sequences → shorter or static alternatives
- Simultaneous multi-element choreographies → fewer actors

### Why

Mid-range phones are first-class clients. Premium means **smooth**, not “more effects.”

---

## 13. Performance Philosophy

Premium that stutters is not premium.

### Principles that protect quality and FPS

1. **Animate perception, not layout** — favor opacity and transform-like movement conceptually; avoid constant reflow storytelling.
2. **Limit concurrent actors** — few layers moving meaningfully beats many layers twitching.
3. **Rank motion by section** — spend budget on Hero, Projects, Process.
4. **Defer offscreen richness** — calm until a section approaches.
5. **Images before effects** — compressed media first; motion never hides slow assets.
6. **One depth recipe reused** — shared language is cheaper than unique physics per block.
7. **Touch devices get the simplified depth profile** by default.
8. **Measure on real mid-range Android**, not only desktop demos.

### Emotional honesty

If a motion cannot stay smooth, **cut amplitude before cutting the idea** — a quieter parallax still reads as depth; a janky one reads as amateur.

---

## 14. Accessibility (Reduced Motion)

### Commitment

Users who prefer reduced motion still get a **complete, beautiful, understandable** site — not a broken or empty one.

### Graceful simplification strategy

| Default experience | Reduced-motion experience |
|--------------------|---------------------------|
| Parallax / float / scale drift | Static framing; images already in final crop |
| Scroll-linked choreography | Instant or short opacity crossfade to final state |
| Pinned narrative steps | Static stacked steps, fully readable |
| Hover deepen | Focus-visible styles; no reliance on motion for meaning |
| Page transitions | Instant cut or minimal fade |
| Menu cascade | Immediate present / dismiss |
| Loading flourish | Simple opacity |

### Rules

- **Never convey meaning by motion alone.**
- Honor OS/browser reduced-motion preference globally.
- Keep focus states obvious without animation dependency.
- Autoplaying decorative motion: off under reduced motion.
- Test keyboard paths with motion disabled.

### Why luxury

Inclusion is finish quality — like specifying accessible thresholds in a real interior.

---

## 15. Motion Principles (Project Rules)

Every future animation must obey these principles:

1. **Purpose first** — Story, hierarchy, usability, or emotion; otherwise cut.
2. **Restraint is luxury** — Smaller and fewer beats louder and more.
3. **One idea per section** — Avoid motion clutter.
4. **Rank the energy** — Projects and Process may soar; Services stay quiet.
5. **Images over chrome** — Photography moves more than UI chrome.
6. **Depth over gimmicks** — Planes and parallax beat spins and bounces.
7. **Text stays readable** — Never sacrifice legibility for flair.
8. **Shared easing family** — One voice across the product.
9. **Calm over clever** — If it feels tricky, it’s wrong.
10. **Mobile is a first-class motion design** — Not a downgrade mindset; a distinct profile.
11. **Performance is part of aesthetics** — Jank breaks the brand.
12. **Reduced motion is a designed mode** — Not an afterthought dump.
13. **No template signatures** — Reject identical fade-up grids and bounce CTAs.
14. **Continuity across routes** — Pages feel like one monograph.
15. **When in doubt, remove** — Silence is on-brand.

**Relationship:** §15 rules animators. §22 rules the product experience. Tokens, budget, and hierarchy enforce both.

---

## 16. Motion Tokens

Named language so every future decision uses the **same vocabulary**. Tokens are conceptual — not engineering specs.

### Duration family

| Token | Character | Use |
|-------|-----------|-----|
| `motion.duration.instant` | Immediate acknowledgment | Press, tab active, focus ring |
| `motion.duration.micro` | Tiny UI confirmations | Button hover settle, link underline |
| `motion.duration.short` | Standard UI / small reveals | Menu item cascade step, form awaken |
| `motion.duration.medium` | Section content arriving | Heading resolve, plane fade-in |
| `motion.duration.narrative` | Story beats | Process steps, project chapter enters |
| `motion.duration.cinematic` | Rare, held moments | Hero inhale, primary project presence |

**Rule:** Prefer the **shortest** token that still feels intentional. Cinematic is rationed.

### Easing family

| Token | Feel | Use |
|-------|------|-----|
| `motion.ease.standard` | Calm, predictable | Default for most UI |
| `motion.ease.emphasize` | Slightly stronger arrival | Display type, project frames |
| `motion.ease.exit` | Soft departure | Overlays closing, section release |
| `motion.ease.spring.subtle` | Barely physical press | Button press only — never for scroll scenes |

**Forbidden easings (by character):** elastic cartoon, harsh linear cuts for luxury storytelling, bouncy overshoot on images/type.

### Distance / amplitude family

| Token | Meaning |
|-------|---------|
| `motion.amp.hair` | Barely perceptible (chrome, parallax whisper) |
| `motion.amp.soft` | Default luxury move (type rise, image settle) |
| `motion.amp.present` | Clearly felt but composed (project deepen) |
| `motion.amp.stage` | Reserved for Hero / Projects emotional peaks |

### Depth / parallax family

| Token | Meaning |
|-------|---------|
| `motion.depth.none` | Locked to document flow (body text, forms, chrome) |
| `motion.depth.subtle` | Mobile-safe image drift |
| `motion.depth.standard` | Desktop section depth |
| `motion.depth.rich` | Projects / Hero only |

### Stagger family

| Token | Meaning |
|-------|---------|
| `motion.stagger.none` | Single unit |
| `motion.stagger.tight` | Related items (nav links) |
| `motion.stagger.editorial` | Short cascade (process numbers → copy) |
| `motion.stagger.gallery` | Project sequence — never a long domino of every card |

**Why tokens:** One voice across the site; WordPress themes use random preset timings. Tokens make restraint enforceable.

---

## 17. Interaction Hierarchy

Not everything may “perform.” Rank governs **who is allowed to move how much**.

| Rank | Actors | Allowed energy | Examples |
|------|--------|----------------|----------|
| **R0 — Silent** | Footer utilities, legal, inert captions | None / instant state only | Copyright, static labels |
| **R1 — Chrome** | Header, bottom nav, menu chrome | Micro + instant | Tab active, menu open |
| **R2 — Controls** | Buttons, links, inputs, filters | Micro → short | CTA hover, field focus |
| **R3 — Content** | Body, lists, service rows | Short → medium; depth none/subtle | Philosophy copy |
| **R4 — Emphasis** | Display type, process numbers, why-us lines | Medium; soft amp | Section titles |
| **R5 — Media** | Photography, project frames | Medium → cinematic; depth subtle→rich | Portfolio imagery |
| **R6 — Peak narrative** | Hero composition, Featured Projects zone, Design Process story | Highest allowed budget | Emotional center |

**Conflict rule:** If R5/R6 motion fights R3 readability, **R3 wins**.  
**Chrome rule:** R1 never borrows R6 language (no parallax nav, no floating bottom bar).

**Why:** Hierarchy prevents “everything animates equally” — the template failure mode.

---

## 18. Animation Budget

Treat motion like a **lighting budget** in an interior: finite, allocated to rooms that matter.

### Global budget ideas

- **Concurrent movers:** Few intentional actors on screen; prefer 1 primary + optional secondary plane.
- **Peak sections:** Hero, Featured Projects, Design Process may spend more.
- **Quiet sections:** Services, Why Choose (moderate), Footer — spend little or nothing.
- **Per-scroll-frame feeling:** Depth should read as calm drift, not constant busywork.
- **Route changes:** One continuous transition language — not a new spectacle each time.

### Spend table (homepage)

| Section | Budget | Notes |
|---------|--------|-------|
| Hero | High | Entrance + living depth |
| Brand Philosophy | Low | Type-led |
| Featured Projects | **Maximum** | Emotional center |
| Why Choose | Low–medium | Clarity |
| Services | Minimal | Readability |
| Design Process | High (story) | Guided, not flashy |
| Contact CTA | Low | Resolve |
| Footer | None | Utility |

### Overspend signals (cut immediately)

- Multiple equal parallax layers fighting
- Every heading using cinematic duration
- Hover + scroll + stagger all at full amp together
- Mobile jank → cut amplitude before cutting meaning

**Why:** Budget is how “never flashy” becomes operational — and why GSAP is used for authored peaks, not carpet-bombing.

---

## 19. Visual Rhythm

Rhythm is the **musical structure** of the scroll — independent from any single effect.

### Phrase structure (repeatable)

1. **Approach** — awareness  
2. **Arrive** — readable settle  
3. **Dwell** — optional depth while reading  
4. **Release** — handoff to next beat  

### Alternation (anti-fatigue)

- After a **high-depth** phrase (Projects), follow with a **quieter** phrase (Why Choose / Services).  
- After **typographic** calm (Philosophy), allow **media** to lead (Projects).  
- Process uses **step rhythm** (01 → 02 → 03), not continuous wash.

### Downbeat vs upbeat

- **Downbeats:** Hero land, first featured project, process step locks, CTA.  
- **Upbeats:** Soft connecting scroll, ambient parallax, micro chrome.

**Why:** Magazines pace spreads; WordPress repeats the same fade. Rhythm makes the rebuild feel authored.

---

## 20. Negative Space Philosophy

**Stillness and empty space are motion materials.**

- Air between sections is a **rest** — do not fill rests with animation.  
- Motion should **enter space that already exists**, not invent chaos to occupy it.  
- Large whitespace means **permission to move less**, not permission to decorate more.  
- If a section feels empty, fix **content/composition** — don’t compensate with motion.  
- Parallax and float must leave **quiet margins**; depth that crowds edges feels cheap.

### Spatial silence rules

- No motion in pure spacer regions  
- No looped ambient motion in empty side gutters  
- Let images and type breathe; don’t animate the void

**Why luxury:** Empty space signals confidence. Templates fear emptiness; we design it.

---

## 21. Loading Experience

First motion impression often happens **before** the hero story.

### Principles

- Loading should feel like **lights coming up in a room**, not a SaaS spinner festival.  
- Prefer **progressive reveal of real content structure** over decorative loaders.  
- Avoid layout jumps — space reserved; media settles into place (soft settle character).  
- Brand presence may appear early (wordmark calm); content follows without theatrical delay.  
- Never block the user behind long exclusive animation before usefulness.  
- Errors/retry: still, honest, no shake theater.

### States (conceptual)

| State | Feel |
|-------|------|
| Initial paint | Calm shell; no jumpiness |
| Media pending | Soft placeholder or muted plane — not skeleton carnival |
| Media ready | Short settle into final photography |
| Route pending | Continuity with site transition language |
| Failure | Clear message; zero novelty motion |

### Reduced motion

Loading simplifies to immediate content or minimal fade — no choreographed boot sequence.

**Why:** Template loaders feel generic; a composed load sequence is part of premium agency craft — and part of why performance + React matter.

---

## 22. Experience Principles

Broader than §15 Motion Principles. These govern **the whole browsing experience**; motion must serve them.

1. **Taste before tricks** — If it doesn’t improve perceived taste, cut it.  
2. **Guide, don’t entertain** — Attention is directed, not distracted.  
3. **One conversation at a time** — Follow the approved narrative spine.  
4. **Photography is the product** — UI and motion support images, never upstage them.  
5. **Calm is a feature** — Anxiety-inducing motion is off-brand.  
6. **Depth is earned** — Use rich depth only where the story peaks.  
7. **Rhythm over noise** — Phrase, rest, phrase.  
8. **Space is sacred** — Negative space is designed; motion doesn’t invade it.  
9. **Hierarchy is non-negotiable** — Interaction ranks beat personal preference.  
10. **Budget is ethical** — Smooth mid-range devices > desktop demo glory.  
11. **Mobile is authored** — Thumb-first chrome and simplified depth profile.  
12. **Inclusion is finish** — Reduced motion is a first-class mode.  
13. **Continuity is brand** — Pages feel like one monograph.  
14. **Originality is mandatory** — No WordPress/Elementor/Livspace layout or motion clones.  
15. **Remove to refine** — The final form of luxury motion is often less.

---

## Alignment with homepage narrative

| Section | Motion role |
|---------|-------------|
| Hero | Immersive first impression; layered entrance + quiet depth |
| Brand Philosophy | Typographic calm; low depth |
| Featured Projects | Peak depth & desire |
| Why Choose Twelve Trees | Clarity; moderate reveal |
| Services | Minimal motion; content leads |
| Design Process | Guided story motion |
| Contact CTA | Soft resolve |
| Footer | Static |

---

## Approval gate

**This is the final editorial revision.** Please approve to freeze this document.

Until approved:

- No Hero motion concepts in detail beyond this philosophy  
- No section implementation  
- No GSAP/React animation work  

After approval, this Motion Design System is **frozen**. Next step: **Hero experience concepts** (still pre-code), using this system as law.
