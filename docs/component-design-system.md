# Component Design System — Twelve Trees Elements

**Status:** Approved and frozen (Phase 2)  
**Depends on:** Design System Foundation (Phase 1 — frozen) · Motion Design System · Homepage art directions  
**Out of scope:** Section layout compositions (Phase 3) · React code · visual mock files  

**Locked:** Mobile chrome = Bottom nav (C02) + overlay (C03); header on `md+`. Primary button = ink fill. Inventory C01–C28.

---

## Table of contents

1. [Principles](#1-principles)
2. [Component inventory](#2-component-inventory)
3. [Chrome](#3-chrome)
4. [Actions & text controls](#4-actions--text-controls)
5. [Editorial primitives](#5-editorial-primitives)
6. [Media](#6-media)
7. [Forms](#7-forms)
8. [Structure](#8-structure)
9. [Feedback](#9-feedback)
10. [Approval gate](#10-approval-gate)

---

## 1. Principles

1. **Reuse over one-offs** — section art direction composes these parts; it does not invent new chrome.  
2. **Type-first** — most components are typography + space; decoration is rare.  
3. **Flat by default** — no card chrome unless interaction requires a container (forms).  
4. **States are designed** — hover/focus/active/disabled/error/success defined before build.  
5. **Motion ranks** — R0–R6 from MDS; chrome stays R1; media may reach R5–R6.  
6. **Tokens only** — colors, type roles, space, radius, motion from Phase 1.  
7. **A11y non-negotiable** — name, role, focus, contrast, reduced motion.

---

## 2. Component inventory

| ID | Component | Primary use |
|----|-----------|-------------|
| C01 | SiteHeader | Desktop/tablet top chrome |
| C02 | MobileBottomNav | Thumb utility nav |
| C03 | MobileMenuOverlay | Full-screen / sheet nav |
| C04 | ButtonPrimary | Primary actions (submit, key CTA) |
| C05 | ButtonSecondary | Secondary actions |
| C06 | TextLink | Inline / folio links |
| C07 | TextLinkExternal | tel/mailto/external |
| C08 | FolioLabel | Section whispers |
| C09 | SectionHeading | Quiet section titles / frames |
| C10 | DisplayBlock | Hero / belief display type |
| C11 | BodyBlock | Paragraphs / gloss |
| C12 | IndexMark | `01` `02` `03` |
| C13 | LedgerItem | Why Choose / Services row |
| C14 | EditorialCaption | Project meta under/ beside plates |
| C15 | ProjectPlate | Featured project image frame |
| C16 | HeroDiptych | Photo plate + type page + gutter |
| C17 | MaterialDetailPlate | Philosophy optional figure |
| C18 | ProcessStep | Concept / Design / Development station |
| C19 | ProcessSpine | Desktop journey rail (optional structure) |
| C20 | SectionShell | Max-width, gutters, vertical padding |
| C21 | Hairline | Dividers / gutter rule |
| C22 | FormField | Label + input/textarea |
| C23 | ContactForm | Enquiry form composition |
| C24 | ContactFacts | Phone / email / address stack |
| C25 | InvitationBlock | Contact CTA copy + actions |
| C26 | FooterBar | Utility footer |
| C27 | SkipLink | A11y skip to content |
| C28 | FocusRing | Shared focus treatment (tokenized) |

---

## 3. Chrome

### C01 — SiteHeader

| | |
|--|--|
| **Purpose** | Persistent wayfinding + brand on `md+`; quiet monograph chrome. |
| **Hierarchy** | Wordmark (strongest) → nav links (caption/title) → optional text CTA (Enquire). |
| **Contents** | Logo/wordmark · Work · Services · About · Contact (or Enquire). |
| **States** | `rest` · `scrolled` (denser bar, optional hairline) · link `hover`/`focus`/`current`. |
| **Responsive** | Visible `md+`. On small screens, defer primary nav to C02/C03; may keep wordmark only. |
| **Motion** | R1 · `micro`/`instant` · no parallax. Scrolled state `short`. |
| **A11y** | `banner` · nav `navigation` · current page `aria-current` · focus visible. |

### C02 — MobileBottomNav

| | |
|--|--|
| **Purpose** | Thumb-first utility (Livspace *lesson*, original visual). |
| **Hierarchy** | Equal items; `current` slightly stronger weight/tone. |
| **Contents** | 3–5 items e.g. Home · Work · Services · Contact (labels short). |
| **States** | `rest` · `current` · `pressed`. |
| **Responsive** | `base`–`md` only; hidden `lg+` if header owns nav. Safe-area bottom inset. |
| **Motion** | R1 · `instant` active · no bounce. |
| **A11y** | `navigation` · targets ≥44px · `aria-current` · labels not icon-only unless named. |

### C03 — MobileMenuOverlay

| | |
|--|--|
| **Purpose** | Full nav when bottom bar is insufficient / overflow. |
| **Hierarchy** | Links large, stacked; close control clear. |
| **States** | `closed` · `open` · link hover/focus. Backdrop dim. |
| **Responsive** | Mobile/tablet; optional hamburger in header wordmark row. |
| **Motion** | R1 · open/close `short`–`medium` · `ease.emphasize` in / `ease.exit` out · link `stagger.tight` max. Reduced motion: instant. |
| **A11y** | Focus trap while open · Escape closes · return focus to trigger · `aria-modal`. |

### C27 — SkipLink

| | |
|--|--|
| **Purpose** | Keyboard skip to main. |
| **States** | Visually hidden until focus. |
| **Motion** | R0/R1 instant. |
| **A11y** | First focusable in document. |

---

## 4. Actions & text controls

### C04 — ButtonPrimary

| | |
|--|--|
| **Purpose** | Highest-priority action (Submit, primary Enquire). |
| **Hierarchy** | Stronger than secondary; never larger than Display type. |
| **Visual** | `font-sans` Title/Body · `radius-md` max · fill `ink` or outline+`accent` — **recommend:** fill `ink`, text `bg` (quiet luxury) OR outline `ink` with `accent` on focus. Prefer **ink fill** for submit. |
| **States** | `rest` · `hover` (`accent-hover` border or slight lift amp.hair) · `focus` (C28) · `active` (press amp.hair) · `disabled` (opacity ~0.4, no pointer) · `loading` (optional, no spinner carnival). |
| **Responsive** | Full-width optional on mobile forms; auto width desktop. Min height 44px. |
| **Motion** | R2 · `micro` hover · `instant` press · `spring.subtle` press only. |
| **A11y** | Real `<button>` · disabled not focus-trapping · loading announced. |

### C05 — ButtonSecondary

| | |
|--|--|
| **Purpose** | Secondary actions (View all work as button if not TextLink). |
| **Visual** | Outline hairline or text-button style. |
| **States** | Same set as primary, quieter. |
| **Motion** | R2 · `micro`. |
| **A11y** | Same as primary. |

### C06 — TextLink

| | |
|--|--|
| **Purpose** | Folio CTAs, inline links, “View all work”. |
| **Hierarchy** | Body/Caption; underline on hover/focus. |
| **States** | `rest` (`ink` or `accent`) · `hover` · `focus` · `visited` (optional subtle). |
| **Responsive** | Wrap naturally; hit area padded on mobile. |
| **Motion** | R2 · underline `micro`. |
| **A11y** | Clear name · focus visible · don’t rely on color alone. |

### C07 — TextLinkExternal

| | |
|--|--|
| **Purpose** | `tel:` `mailto:` external URLs. |
| **Same as C06** plus: announce new window if `target=_blank` + `rel`. Phone/email prefer native schemes. |

### C28 — FocusRing

| | |
|--|--|
| **Purpose** | Shared focus affordance. |
| **Visual** | 2px `accent` or `line-strong` + offset on `bg`. |
| **Motion** | Instant appear. |
| **A11y** | Never `outline: none` without this. |

---

## 5. Editorial primitives

### C08 — FolioLabel

| | |
|--|--|
| **Purpose** | Section whisper (“Selected work”, “Philosophy”). |
| **Hierarchy** | Weakest text in section (`text-caption`, tracking). |
| **States** | Static (R0). |
| **Responsive** | Same role all breakpoints. |
| **Motion** | None (or arrive with section `medium`). |
| **A11y** | Not the only heading — pair with real heading when needed. |

### C09 — SectionHeading

| | |
|--|--|
| **Purpose** | Quiet frames (“Why Twelve Trees”, Services frame). |
| **Hierarchy** | Below Display; above Body — Title or Display M per art direction. |
| **States** | Static. |
| **Motion** | R4 · `medium` · `ease.emphasize` on section enter. |
| **A11y** | Correct heading level (`h2` section default). |

### C10 — DisplayBlock

| | |
|--|--|
| **Purpose** | Hero lines · Philosophy belief. |
| **Hierarchy** | Strongest type in context (Display XL/L/M). |
| **States** | Static after settle. |
| **Responsive** | Scale down per type table; 2–4 lines max. |
| **Motion** | R4–R6 · narrative/cinematic enter · then still. |
| **A11y** | Semantic heading · contrast on `bg`. |

### C11 — BodyBlock

| | |
|--|--|
| **Purpose** | Paragraphs, glosses, definitions. |
| **Hierarchy** | Body / Body sm · measure 55–70ch. |
| **States** | Static. |
| **Motion** | R3 · after display · `stagger` none/tight. |
| **A11y** | Real text nodes · adequate contrast (`ink` / `ink-muted`). |

### C12 — IndexMark

| | |
|--|--|
| **Purpose** | `01` `02` `03` for Why / Services / Process. |
| **Hierarchy** | Index role; leads title. |
| **States** | Static; Process may emphasize “active” step (weight/color muted→ink). |
| **Motion** | R4 · appears before title (`stagger.editorial`). No counting animation. |
| **A11y** | Don’t rely on number alone — title required. |

### C13 — LedgerItem

| | |
|--|--|
| **Purpose** | One Why Choose reason or Services offer row. |
| **Hierarchy** | Index → Title → Gloss → optional inclusions (caption). |
| **States** | Static; optional link whole row later. |
| **Responsive** | Full-width stack; never 3-up cards. |
| **Motion** | R3–R4 · editorial stagger within item; rests between items from spacing tokens. |
| **A11y** | Heading/title semantics · list structure when in a set (`ol`/`ul` as appropriate). |

### C14 — EditorialCaption

| | |
|--|--|
| **Purpose** | Project title · place · typology under/ beside plate. |
| **Hierarchy** | Title then meta caption. **Off-image.** |
| **States** | Static. |
| **Responsive** | Under plate on mobile; side or under on desktop per layout. |
| **Motion** | R3 · after plate settle. |
| **A11y** | Text alternative relationship to image (`figure`/`figcaption`). |

---

## 6. Media

### C15 — ProjectPlate

| | |
|--|--|
| **Purpose** | Featured project photograph frame. |
| **Hierarchy** | Image dominates; caption separate (C14). |
| **States** | `rest` · `hover` (desktop deepen) · `focus` (if link). |
| **Responsive** | Full-width filmstrip mobile; large asymmetric desktop. `radius-none`. |
| **Motion** | R5–R6 · reveal + depth per MDS · hover `amp.present` desktop only. |
| **A11y** | Meaningful `alt` · if linking, name includes project title · reduced motion: no parallax. |

### C16 — HeroDiptych

| | |
|--|--|
| **Purpose** | Photo plate \| gutter \| type page. |
| **Hierarchy** | Photo light first · then Display on type page · folio CTA last. |
| **States** | Entrance sequence then dwell. |
| **Responsive** | Horizontal diptych `lg+`; stacked photo then type page mobile. |
| **Motion** | R6 · cinematic image · then type · CTA last · image depth only. |
| **A11y** | Reduced motion: final static diptych/stack · heading structure intact. |

### C17 — MaterialDetailPlate

| | |
|--|--|
| **Purpose** | Optional Philosophy craft figure. |
| **Hierarchy** | Subordinate to belief type. |
| **States** | Static. |
| **Responsive** | Side column desktop; short full-width strip mobile. |
| **Motion** | R3 · `depth.none` or `subtle`. |
| **A11y** | Decorative or short alt describing material — not redundant of belief. |

### C18 — ProcessStep

| | |
|--|--|
| **Purpose** | One of Concept / Design / Development. |
| **Hierarchy** | Index → Title → Gloss. |
| **States** | `upcoming` · `active` · `passed` (emphasis only). |
| **Responsive** | Spine station desktop; stacked chapter mobile. |
| **Motion** | R6 story · scroll-linked activation · reduced motion: all steps equally complete static. |
| **A11y** | Steps as ordered list · active state not color-only. |

### C19 — ProcessSpine

| | |
|--|--|
| **Purpose** | Desktop rail connecting C18. |
| **Hierarchy** | Quiet structural line (`hairline`). |
| **States** | Optional progress emphasis. |
| **Responsive** | Hidden on mobile. |
| **Motion** | Soft emphasis travel `amp.soft` — never clip-art arrows. |
| **A11y** | Decorative — steps carry semantics. |

---

## 7. Forms

### C22 — FormField

| | |
|--|--|
| **Purpose** | Label + input/textarea. |
| **Hierarchy** | Label caption · value body. |
| **Visual** | `bg-elevated` · `line` border · `radius-sm` · no pill. |
| **States** | `rest` · `hover` · `focus` (line-strong + ring) · `error` · `disabled`. |
| **Responsive** | Full width in form column. |
| **Motion** | R2 · focus `micro`. |
| **A11y** | Label `for`/wrapped · error `aria-describedby` · autocomplete attributes. |

### C23 — ContactForm

| | |
|--|--|
| **Purpose** | First name · Email · Phone · Message + Submit (C04). |
| **Hierarchy** | Fields equal; Submit primary at end. |
| **States** | `idle` · `submitting` · `success` · `error` (form-level). |
| **Responsive** | Full width mobile; column in diptych/split desktop. |
| **Motion** | R2 · success calm `short`/`medium`. |
| **A11y** | `form` · group errors · don’t clear inputs on error unexpectedly. |

### C24 — ContactFacts

| | |
|--|--|
| **Purpose** | Phone · email · address stack. |
| **Hierarchy** | Phone prominent · email · address muted. |
| **States** | Links hover/focus. |
| **Responsive** | Above or beside form per Contact art direction; call-first mobile. |
| **Motion** | R2 on links only. |
| **A11y** | Valid `tel`/`mailto` · address as text. |

---

## 8. Structure

### C20 — SectionShell

| | |
|--|--|
| **Purpose** | Consistent gutters, max-width, vertical padding tokens. |
| **Variants** | `narrow` · `text` · `default` · `wide` · `fullBleed` (media). |
| **States** | None. |
| **Responsive** | Padding `space-5` → `space-8`; section Y padding from art direction rests. |
| **Motion** | None (children animate). |
| **A11y** | Prefer `<section aria-labelledby>` · one `h2` per section default. |

### C21 — Hairline

| | |
|--|--|
| **Purpose** | Gutter join, ledger rules, header scrolled edge. |
| **Visual** | 1px `color-line`. |
| **Motion** | R0. |
| **A11y** | Decorative (`aria-hidden` or CSS only). |

### C25 — InvitationBlock

| | |
|--|--|
| **Purpose** | Contact CTA copy cluster (folio + invitation line + optional secondary links). |
| **Composes** | C08 · C09/C11 · C07. |
| **Motion** | R3 low. |
| **A11y** | Heading + text. |

### C26 — FooterBar

| | |
|--|--|
| **Purpose** | Utility footer. |
| **Hierarchy** | Weakest on page — caption/body only. |
| **Contents** | Blurb · nav · contact · social · ©. |
| **States** | Link hover/focus only. |
| **Responsive** | Columns `md+`; stack mobile. |
| **Motion** | R0. |
| **A11y** | `contentinfo` · nav labelled. |

---

## 9. Feedback

Form success/error messages:

| | |
|--|--|
| **Purpose** | Calm confirmation or repair guidance. |
| **Visual** | Text + `success` / `danger` tokens — no toast carnival. |
| **Motion** | `short` opacity. |
| **A11y** | `aria-live="polite"`. |

---

## 10. Document control

**Phase 2 frozen.** Do not change component contracts without an explicit revision request.

**Locked:** C01–C28 inventory · bottom nav + overlay mobile chrome · ink-fill primary button · token-bound states/motion/a11y as written.

**Next (only when requested):** Phase 3 — Experience Design (homepage section by section: desktop → tablet → mobile).
