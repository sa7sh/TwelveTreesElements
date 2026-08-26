# Phase 3 — Experience Design: Footer

**Status:** Approved and frozen (Phase 3.8)  
**Phase:** 3 — Experience Design (section 8 of 8 — final)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Footer art direction (frozen) · Design System · Components · Contact CTA experience (3.7)  

**Out of scope:** React · Phase 4 · marketing blocks in footer  

**Locked:** 3-column desktop utility · stacked mobile · R0 · space-10 after Contact · no portfolio widgets.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Contact CTA](#3-handoff-from-contact-cta)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion](#7-motion)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Utility cool-down** after Invitation — identity, nav, legal, social.

**User should** find links/contact/legal without feeling a second sales pitch.

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Footer | C26 FooterBar |
| Optional top rule | C21 Hairline |
| Nav links | C06 |
| Social / tel / mail | C07 |
| Shell | C20 `default` |

---

## 3. Handoff from Contact CTA

| From Contact | Into Footer |
|--------------|-------------|
| Emotional invitation | **Cool utility** |
| Form energy | **R0 silent** |

**Top rest:** `space-10` — Footer must not glue to Submit.

Optional hairline separator after rest.

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | 3 columns: blurb · nav · contact/social | Clear utility |
| **D2** | 4 columns including “latest projects” | **Rejected** |
| **D3** | Single row compressed | Too dense |

**Recommendation: D1.**

### Composition

```text
[ space-10 ]
[ optional hairline ]

┌──────────────┬──────────────┬──────────────┐
│ Short blurb  │ Nav links    │ Phone        │
│              │ Work         │ Email        │
│              │ Services     │ Address      │
│              │ About        │ Social       │
│              │ Contact      │              │
└──────────────┴──────────────┴──────────────┘
© Twelve Trees Elements Pvt. Ltd.

[ space-7 bottom + safe padding ]
```

### Grid / alignment

- 12-col: 4 / 4 / 4 or 5 / 3 / 4.  
- Blurb ≤ ~40ch.  
- Nav vertical list or compact stack — not mega-menu.  
- © full-width below columns, Caption, `ink-subtle`.  
- Type: Body sm / Caption only — **no Display**.

### Hierarchy

Weakest band on page. Links quieter than Contact CTA invite.

---

## 5. Tablet experience

**Breakpoint:** `md`

2 columns: blurb+© stack | nav+contact — **or** single column if cramped.

Padding `space-7`. Prefer:

```text
blurb
nav (horizontal wrap or vertical)
contact + social
©
```

---

## 6. Mobile experience

**Breakpoint:** `base`

```text
[ space-10 ]
blurb
nav (vertical, ≥44px taps)
phone · email · address
social
©
[ space-8 + bottom-nav clearance ]
```

Padding `space-5`. No accordions required.

---

## 7. Motion

**None (R0).** Link hover/focus `micro` only.

---

## 8. Content slots

| Slot | Rules |
|------|--------|
| Blurb | One short factual line — Mumbai / Navi Mumbai interiors |
| Nav | Final IA routes |
| Contact | May repeat CTA facts |
| Social | Only real profiles |
| Legal | © Twelve Trees Elements Pvt. Ltd. |

No portfolio widgets, newsletters, testimonials.

---

## 9. QA checklist

- [ ] Separated from Contact by large rest  
- [ ] Utility only — no pitch / no project carousel  
- [ ] Caption/body type only  
- [ ] R0 motion  
- [ ] Bottom-nav clearance on mobile  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.8 frozen.** Do not change Footer layout contracts without an explicit revision request.

**Phase 3 complete.** All homepage experience-design sections (3.1–3.8) are frozen.

**Next (only when requested):** Phase 4 — High-Fidelity UI.
