# Phase 4 — High-Fidelity UI: Contact CTA

**Status:** Approved and frozen (Phase 4.7)  
**Depends on:** Experience Design Contact CTA (3.7) · art direction · Design System · Components · Process HF (4.6)  
**Goal:** React-ready implementation spec.  

**Locked:** Desktop split D1 · tablet/mobile single column · call-first mobile · form + visible contacts · low motion.

---

## 1. Implementation tree

```text
<section id="contact" aria-labelledby="contact-heading">
  C20 SectionShell (default)
    .contactGrid (lg+)
      .formCol → C23 ContactForm (C22×4 + C04)
      .infoCol → C25 InvitationBlock + C24 ContactFacts
    .contactStack (md↓)
      C25 → C24 (phone first) → C23
    aria-live region for success/error
</section>
```

`h2#contact-heading` in invitation.

---

## 2. Surface & color

| Element | Token |
|---------|-------|
| bg | `--color-bg` |
| invitation | `--color-ink` |
| facts muted | `--color-ink-muted` |
| inputs | `bg-elevated` `#FAF8F4` + border `color-line` |
| focus | `color-line-strong` + C28 accent ring |
| submit | fill `ink` / text `bg` |
| error / success | `--color-danger` / `--color-success` |

No photo hero, testimonials, urgency badges.

---

## 3. Desktop HF (`lg+`)

| Prop | Spec |
|------|------|
| Padding Y | `space-10` (after Process; before Footer) |
| Padding X | `space-8` |
| Grid | 12-col; form `1 / 8`; info `8 / 13` (≈7/5) |
| Column gap | `space-8` |
| Field gap | `space-4`–`space-5` |
| Input height | min 44px; textarea min 8rem |
| Radius | `radius-sm` (2px) |
| Submit | C04 ink fill; `mt-space-5`; min-height 44px |

Info column: folio → invitation (`space-4`) → facts (`space-6` between phone/email/address).

---

## 4. Tablet / mobile HF

Single column:

```text
folio → invitation → phone → email → form → submit → address
```

| Prop | `md` | `base` |
|------|------|--------|
| Padding X | `space-7` | `space-5` |
| Phone control | text link | large tap ≥44px |
| Bottom | `space-10` | `space-10` + nav + safe-area |

---

## 5. Form fields

| Field | Type | Autocomplete | Required |
|-------|------|--------------|----------|
| First name | text | given-name | yes |
| Email | email | email | yes |
| Phone | tel | tel | yes |
| Message | textarea | — | yes |

Labels always visible (Caption). Placeholder optional, not label replacement.

---

## 6. Motion

Approach `medium`; focus/press R2 `micro`/`instant`; success `short`–`medium` calm. No parallax. Reduced motion: static.

---

## 7. Placeholder copy

| Slot | Draft |
|------|--------|
| Folio | `Contact` |
| Invitation | `Tell us about your project.` |
| Submit | `Send message` |
| Success | `Thank you — we will reply shortly.` |
| Phone | `9326623746` (verify) |
| Email | `twelvetreeselements@gmail.com` (verify spelling) |
| Address | `M13, 1st floor, APMC Market 2, Phase 2, Sector 19, Turbhe, Vashi, Navi Mumbai` |

---

## 8. Acceptance

- [ ] Form + visible tel/mailto/address  
- [ ] Split desktop; call-first mobile  
- [ ] A11y labels, focus, aria-live  
- [ ] Large rest before Footer  
- [ ] Tokens only  

## Document control

**Frozen.**
