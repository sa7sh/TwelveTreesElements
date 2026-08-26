# Phase 4 — High-Fidelity UI: Footer

**Status:** Approved and frozen (Phase 4.8)  
**Depends on:** Experience Design Footer (3.8) · art direction · Design System · Components · Contact HF (4.7)  
**Goal:** React-ready implementation spec.  

**Locked:** 3-column desktop utility · stacked mobile · R0 · space-10 after Contact · no portfolio widgets.

---

## 1. Implementation tree

```text
<footer id="site-footer">
  C20 shell
  optional C21 hairline
  C26 FooterBar
    .blurb
    nav (C06 links)
    .contact + social (C07)
    .legal ©
</footer>
```

`contentinfo` landmark. Nav `aria-label="Footer"`.

---

## 2. Surface & color

| Element | Token |
|---------|-------|
| bg | `--color-bg` (same monograph) |
| blurb / links | `--color-ink-muted` |
| © / subtle | `--color-ink-subtle` |
| hairline | `--color-line` |
| link hover | `--color-accent` |

No Display type. No shadows.

---

## 3. Desktop HF (`lg+`)

| Prop | Spec |
|------|------|
| Top padding | `space-10` (separation from Contact) |
| Bottom padding | `space-7` |
| Inline | `space-8` |
| Grid | 3×4 cols: blurb · nav · contact/social |
| Gap | `space-7` |
| © | full width below; `mt-space-8`; caption |

Nav: vertical list, `gap-space-3`. Blurb ≤40ch, body-sm.

---

## 4. Tablet HF (`md`)

2 columns or single stack:

```text
blurb
nav (wrap or vertical)
contact + social
©
```

Padding `space-7`. Top `space-10`.

---

## 5. Mobile HF (`base`)

```text
blurb
nav vertical (≥44px taps)
phone · email · address
social
©
[ space-8 + bottom-nav + safe-area ]
```

Padding `space-5`.

---

## 6. Motion

**R0.** Link hover/focus `micro` only.

---

## 7. Placeholder content

| Slot | Draft |
|------|--------|
| Blurb | `Twelve Trees Elements — luxury interiors in Mumbai & Navi Mumbai.` |
| Nav | Work · Services · About · Contact |
| Social | Instagram · Facebook (real URLs only) |
| Legal | `© {year} Twelve Trees Elements Pvt. Ltd.` |

---

## 8. Acceptance

- [ ] Not glued to form  
- [ ] Utility only — no project carousel / pitch  
- [ ] Caption/body only  
- [ ] R0 motion  
- [ ] Tokens only  

## Document control

**Frozen.**

---

# Phase 4 complete

All high-fidelity UI specs for the homepage spine are frozen:

| Sub-phase | File | Status |
|-----------|------|--------|
| 4.1 Hero | `hifi-ui-hero.md` | Frozen |
| 4.2 Brand Philosophy | `hifi-ui-brand-philosophy.md` | Frozen |
| 4.3 Featured Projects | `hifi-ui-featured-projects.md` | Frozen |
| 4.4 Why Choose | `hifi-ui-why-choose.md` | Frozen |
| 4.5 Services | `hifi-ui-services.md` | Frozen |
| 4.6 Design Process | `hifi-ui-design-process.md` | Frozen |
| 4.7 Contact CTA | `hifi-ui-contact-cta.md` | Frozen |
| 4.8 Footer | `hifi-ui-footer.md` | Frozen |

**Next (only when requested):** Phase 5 — React implementation per frozen docs. No redesign during build.
