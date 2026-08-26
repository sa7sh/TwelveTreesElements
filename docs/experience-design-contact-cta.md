# Phase 3 — Experience Design: Contact CTA

**Status:** Approved and frozen (Phase 3.7)  
**Phase:** 3 — Experience Design (section 7 of 8)  
**Breakpoints:** Desktop (`lg+`) → Tablet (`md`) → Mobile (`base`)  
**Sources of truth:** Contact CTA art direction (frozen) · Design System · Components · MDS · Design Process experience (3.6)  

**Out of scope:** React · Phase 4 · Footer layouts · backend form wiring details  

**Locked:** Desktop split D1 · tablet/mobile single column · call-first mobile · form + visible contacts · low motion.
---

## Table of contents

1. [Section goal](#1-section-goal)
2. [Component map](#2-component-map)
3. [Handoff from Design Process](#3-handoff-from-design-process)
4. [Desktop experience](#4-desktop-experience)
5. [Tablet experience](#5-tablet-experience)
6. [Mobile experience](#6-mobile-experience)
7. [Motion choreography](#7-motion-choreography)
8. [Content slots](#8-content-slots)
9. [QA checklist](#9-qa-checklist)
10. [Approval gate](#10-approval-gate)

---

## 1. Section goal

**Invitation chapter** — start the first conversation.

**User should think:** “I can start a conversation with this studio right now.”  
**Not:** “I should hunt for their phone number.”

---

## 2. Component map

| Piece | Component ID |
|-------|----------------|
| Section shell | C20 `default` |
| Invitation copy | C25 (C08 + heading/body) |
| Contact facts | C24 |
| Form | C23 (C22 fields + C04 submit) |
| tel/mailto | C07 |
| Feedback | Success/error live region |
| No hero photo / testimonials | — |

---

## 3. Handoff from Design Process

| From Process | Into Contact |
|--------------|--------------|
| Path clear | **Invitation to act** |
| High story motion | **Low motion / soft resolve** |
| Ends on Development | Enquire feels like next sentence |

**Top rest:** `space-10`.

---

## 4. Desktop experience

**Breakpoint:** `lg+`

### Layout options

| Option | Description | Verdict |
|--------|-------------|---------|
| **D1 (recommended)** | Split ~7 form / ~5 invitation+facts | Art direction; form not hidden |
| **D2** | Split ~5 facts / ~7 form | OK if facts need priority — secondary |
| **D3** | Single column invitation → facts → form | Simpler; use if split feels forced |
| **D4** | Form on full-bleed image | **Rejected** (second hero) |

**Recommendation: D1.**

### Composition (D1)

```text
[ space-10 ]

┌──────────────────────────┬─────────────────────┐
│  Form (C23)              │  folio              │
│  First name              │  invitation line    │
│  Email                   │                     │
│  Phone                   │  Phone (tel)        │
│  Message                 │  Email (mailto)     │
│  [ Submit C04 ]          │  Address            │
└──────────────────────────┴─────────────────────┘

[ space-10 → Footer ]
```

### Grid / alignment

- 12-col: form cols 1–7, facts cols 8–12 (or 1–6 / 7–12).  
- Field stack `space-4`–`space-5` between fields.  
- Submit left-aligned to field column; min height 44px; ink fill.  
- Facts: phone Title/Body strong; email Body; address Body sm muted.  
- No floating shadowed card — fields sit on `bg` / `bg-elevated` inputs only.

### Typography

| Slot | Role |
|------|------|
| Folio | C08 |
| Invitation | C09 Title or Display M (quiet) |
| Facts | Body / Body sm |
| Labels | Caption |
| Input text | Body |

### Visual hierarchy

1. Invitation line + Submit  
2. Form fields / phone  
3. Email · address · folio  

---

## 5. Tablet experience

**Breakpoint:** `md`

Prefer **single column** (D3) for reliability:

```text
folio → invitation → facts (phone first) → form → submit
```

Optional two-column only in landscape if width comfortable; v1 may ship single column for all `md`.

Padding `space-7`. Rest before Footer `space-10`.

---

## 6. Mobile experience

**Breakpoint:** `base`

**Form-first with call affordance** (art direction):

```text
folio → invitation
Phone (large tap) · Email (tap)
Form fields → Submit
Address
[ space-10 + bottom-nav + safe-area → Footer ]
```

- Padding `space-5`.  
- Message textarea: enough scroll room so keyboard doesn’t trap Submit (padding-bottom).  
- Targets ≥44px.

---

## 7. Motion choreography

| Beat | Experience | Token |
|------|------------|-------|
| Approach | Soft settle after Process | `medium` |
| Interact | Focus/press | R2 · `micro` / `instant` |
| Success | Calm confirmation | `short`–`medium` |
| Exit | Still into Footer | — |

No parallax. Reduced motion: static.

---

## 8. Content slots

| Slot | Content |
|------|---------|
| Invitation | 1–2 lines — conversation/project; no urgency |
| Fields | First name · Email · Phone · Message |
| Phone | Real number — verify |
| Email | Real address — verify spelling |
| Address | Vashi / Navi Mumbai studio — verify |
| Success | Brief calm message |
| Errors | Plain language per field / form |

---

## 9. QA checklist

- [ ] Invitation after Path; large rest before Footer  
- [ ] Form + visible phone + email + address  
- [ ] No second hero / testimonials / scarcity  
- [ ] Split desktop; call-first mobile  
- [ ] A11y: labels, focus, live regions  
- [ ] Low motion  
- [ ] Tokens + components only  

---

## 10. Document control

**Phase 3.7 frozen.** Do not change Contact CTA layout contracts without an explicit revision request.

**Next (only when requested):** Phase 3.8 — Footer experience design.
