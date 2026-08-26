# Twelve Trees Elements — Visual layout brief

**Purpose:** Describe how the site *looks* (colours, type, space, images) so an AI browsing the live site knows what it should see.  
**Not:** Source-code / folder structure (see `WEBSITE-STRUCTURE.md` for that).

**Feel in one line:** Light warm-stone luxury interiors monograph — photography-led, large serif headlines, quiet sans body, measured air (not empty), minimal chrome. Not a dark agency site, not a card dashboard, not purple SaaS, **not glassmorphism**.

---

## 1. Colour system (complete)

All colours are warm-neutral. **No purple, no cool blue UI chrome, no neon, no heavy gradients.**

### Core palette

| Token (CSS) | Hex | Swatch role | Where you see it |
|-------------|-----|-------------|------------------|
| `bg` | `#F3EFE8` | Warm stone / page canvas | Default page background, header (scrolled), footer, most sections |
| `bg-elevated` | `#FAF8F4` | Lighter parchment | Commercial + Process bands — **always paired with hairline top/bottom** (`.section-elevated`), not colour alone |
| `bg-inverse` | `#1C1B19` | Near-black ink | “Why Twelve Trees” full-bleed band; primary button fill |
| `ink` | `#1C1B19` | Primary text | Headlines, titles, strong body on light grounds |
| `ink-muted` | `#5C5852` | Secondary text | Decks, definitions, supporting paragraphs |
| `ink-subtle` | `#8A847A` | Tertiary / meta | Folio kickers (uppercase, tracking ~0.08em), locations, captions |
| `line` | `#D9D2C7` | Soft hairline | Default borders, elevated section edges, header |
| `line-strong` | `#B5ADA0` | Stronger rule | Occasional stronger dividers (rare) |
| `accent` | `#6E5A3E` | Bronze | Focus rings; process spine; **Process/Services numerals**; folio mark rules; Craft bronze hairlines; text-link hover |
| `accent-hover` | `#5A4932` | Darker bronze | Hover on accent-coloured controls |
| `accent-muted` | `rgb(110 90 62 / 0.12)` | Bronze wash | **Craft/Materials section fill** (`.section-accent-wash`); list-row hover tint |
| `danger` | `#8F2F2F` | Error red | Form validation errors only |
| `success` | `#3F5D45` | Quiet green | Success states only |

### Contrast rhythm (punctuation)

| Beat | Treatment |
|------|-----------|
| Default chapters | Stone `#F3EFE8` |
| Elevated (Commercial, Process) | `#FAF8F4` + line hairlines + bronze folio mark |
| Accent wash (Craft) | `accent-muted` fill + bronze-tinted borders — **second contrast beat** after Why |
| Inverse (Why) | Full `#1C1B19` — graphic-scale type |

Do not add further inversions — rhythm is ~one dark/accented beat per 4–5 chapters.

### How colour is used on light sections

| UI piece | Colour |
|----------|--------|
| Page / section fill | `#F3EFE8` |
| Elevated section fill | `#FAF8F4` + `border-block` hairline |
| Headline | `#1C1B19` |
| Body / deck | `#5C5852` |
| Folio label (kicker) | `#8A847A`, uppercase, tracking ~0.08em; optional bronze 1.75rem rule above (`.folio-mark`) |
| Hairline borders | `#D9D2C7` default; Craft/Process use bronze-tinted `border-line-bronze` |
| Text links | Ink → **bronze** `#6E5A3E` + underline on hover |
| Primary button | Fill `#1C1B19`, label `#F3EFE8` |
| Focus outline | Bronze `#6E5A3E`, ~2px offset |
| Process/Services numerals | Bronze italic Newsreader, ~`text-numeral` (graphic, not body) |

### How colour is used on the dark band (“Why Twelve Trees”)

| UI piece | Colour |
|----------|--------|
| Section fill | `#1C1B19` |
| Headline / titles | `#F3EFE8` (stone-as-text) or near-white on ink |
| Folio | Light at ~55% opacity on ink |
| Body | Light at ~60% opacity |
| Closing line | Light at ~85% opacity |
| Column hairlines | White/stone at ~20% opacity |

### Hero-specific colour behaviour

| Piece | Colour |
|-------|--------|
| Photo stage behind | Ink `#1C1B19` shows if image letterboxes |
| Text panel over photo | Stone `#F3EFE8` at ~95% opacity |
| Text inside panel | Normal ink / muted (same as rest of site) |
| Header at top of home | Transparent; logo inverted to white; nav links light / white |
| Header after scroll | Stone `#F3EFE8` ~95% + blur; ink logo; muted nav links |

### Photography colour mood (inside images)

Photos themselves carry interiors palette: warm oak, cream plaster, emerald / navy accents, bronze lighting — they should *harmonize* with stone `#F3EFE8` and bronze `#6E5A3E`, not fight with cool grey or neon.

---

## 2. Typography

| Role | Family | Weight | Colour (light grounds) |
|------|--------|--------|-------------------------|
| Display / headlines | **Newsreader** (serif) | Medium (~500) | `#1C1B19` |
| Body, UI, nav, forms | **Figtree** (sans) | Regular / medium | ink or muted |
| Folio kickers | **Figtree** | Medium | `#8A847A`, uppercase, tracking ~0.08em |

### Size tokens (approx.)

| Token | Mobile | Desktop (lg+) | Typical use |
|-------|--------|---------------|-------------|
| `display-hero` | ~2.75rem | **5.75–6.25rem (~92–100px)** | **Why Twelve Trees headline only** — larger than `display-xl`, with room to breathe |
| `display-xl` | 2.5rem (40px) | 4.5rem (72px) | Closing / other large headlines (ceiling for all but Why) |
| `display-l` | 2rem (32px) | 3rem (48px) | Section H2s |
| `display-m` | 1.75rem (28px) | 2.25rem (36px) | Project titles, service names, process step titles |
| `numeral` | ~2.75rem | ~3.5rem | Bronze italic Process/Services indexes |
| `title` | 1.25rem (20px) | 1.5rem (24px) | Smaller serif titles (Why columns) |
| `body` | 1rem (16px) | 1.125rem (18px) | Primary reading copy |
| `body-sm` | 0.9375rem (~15px) | same family | Decks, shorter support |
| `caption` | 0.75rem (12px) | ~0.8125rem | Folios, meta |
| `index` | 0.875rem | 1rem | Small numeric labels if needed |

**Line length:** Headlines often capped (~12–20ch). Body often max ~34–48ch — never full-bleed walls of text.

**Line-height:** Display tight (~1.06–1.15); body relaxed (~1.5–1.6).

---

## 3. Space, radius, shadow

### Spacing scale

| Token | Rem | ~px | Use |
|-------|-----|-----|-----|
| s1 | 0.25 | 4 | Micro |
| s2 | 0.5 | 8 | Tight gaps |
| s3 | 0.75 | 12 | Folio → title gap (small) |
| s4 | 1 | 16 | Title → body |
| s5 | 1.5 | 24 | Page side pad (mobile), medium gaps |
| s6 | 2 | 32 | Paragraph / CTA gaps |
| s7 | 3 | 48 | Row padding in lists; md side pad |
| s8 | 4 | 64 | Larger gaps; lg side pad |
| s9 | 6 | 96 | Between intro and list / gallery |
| s10 | 8 | 128 | Section vertical padding |
| s11 | 10 | 160 | Largest section padding (philosophy, big chapters) |

### Surface chrome

| Token | Value | Use |
|-------|-------|-----|
| Radius sm | 2px | Minimal rounding |
| Radius md | 4px | Still nearly square |
| Shadow soft | `0 1px 2px rgb(28 27 25 / 0.06)` | Scrolled header only — very light |
| Bottom nav height | 3.5rem + safe area | Mobile clearance |

**No:** large border-radius pills, multi-layer drop shadows, glassmorphism blobs.

---

## 4. Global layout shell

| Element | What you see |
|---------|----------------|
| **Max content width** | Wide chapters ~90rem; text shells narrower |
| **Horizontal padding** | s5 → s7 → s8 by breakpoint |
| **Cards** | Essentially none |
| **Corners** | Almost square |

### Chrome (always present)

- **Top header:** Logo left; desktop links right (Work, Services, About, Contact).
- **Mobile:** Hamburger + overlay menu; **bottom tab bar** (Home / Work / Services / Contact).
- **Footer:** Stone ground, links, phone/email (`#1C1B19` links), muted address.

---

## 5. Page 1 — Home (`/`)

Scroll order. Each block = composition + colours.

### 1. Hero (first screen)

**Colours:** Photo full-bleed; text panel stone `#F3EFE8` @ ~95%; ink type; header transparent / white logo.

**Layout:** Nearly full viewport. Image fills stage. Text **bottom-left** on the stone panel (not centered over photo).

**Image:** Open-plan living/dining — warm woods, emerald chairs, bronze lights.

**Text:** Folio → huge Newsreader headline → muted deck → bronze-quiet text link *Enter the project*.

**Motion:** Pin + crossfade to second interior; title panel shrinks to corner.

---

### 2. Signature caption

**Colours:** Page stone `#F3EFE8`; ink title; subtle location; no big photo.

**Layout:** Left-aligned, max ~36rem. Folio `Residential` → title → location → *View project*.

---

### 3. Philosophy

**Colours:** Stone ground; centered ink headline; muted deck; folio subtle.

**Layout:** Centered, max ~56rem. One **medium** 5:3 photo below (cane wardrobe) — not full bleed. Section padding tightened (~s9–s10).

**After Philosophy:** Compact **editorial pause** — bronze rule + Newsreader pull-quote (no card, no glass).

---

### 4. Residential chapter

**Colours:** Stone ground; ink / muted text; photo carries navy/cream interior. Folio with bronze mark.

**Layout (desktop):** Intro above → **text left / tall 4:5 photo right**. Padding ~s8–s9.

**After Craft:** Second editorial pause (pull-quote) before Commercial.

---

### 5. Craft / materials

**Colours:** **Accent wash** `accent-muted` (bronze at 12%) with bronze-tinted borders — second contrast beat. Folio with bronze mark; short bronze rule under headline.

**Layout (desktop):** Tall photo left (bronze-framed) | text right. Media-wall image.

**Note:** Dedicated macro/materials mood-board gallery is **deferred** until true close-up assets (marble vein, walnut grain, brass, textile) are sourced — do not fake macros from wide interiors.

---

### 6. Commercial chapter

**Colours:** Elevated `#FAF8F4` + hairline edges + bronze folio mark.

**Layout:** Compact text block, then **near full-bleed** wide photo (~16:9, tall min-height) breaking the shell — intentional size break vs residential’s contained 4:5 plate.

---

### 7. Process

**Colours:** Elevated band + bronze spine + **bronze italic numerals** (01–05) + bronze-tinted row hairlines; row hover → `accent-muted` wash. More vertical air (`py-s8`).

**Layout:** Intro left | five hairline rows right. **No photos.**

---

### 8. Services

**Colours:** Stone ground; default line hairlines; **bronze italic numerals** (01–04); row hover tint.

**Layout:** Folio + headline → four full-width rows with more air. **No images.**

---

### 9. Why Twelve Trees

**Colours:** Full ink `#1C1B19`; light type opacities as before.

**Layout:** Folio + **`display-hero` Newsreader** (~5.75–6.25rem desktop, max ~16ch) → three columns → closing line. **No images.**

---

### 10. Contact / closing

**Colours:** Back to `#F3EFE8`. Form underlines in line colour; **primary button** ink fill `#1C1B19` + stone label. Links ink→bronze on hover; address muted.

**Layout:** Invite headline → **form left (~6 cols)** | **aside right (~5 cols)** with cane/materials portrait plate + studio contact under it. Closing line below. No glass panels.

---

## 6. Page 2 — Work (`/work`)

**Colours:** Stone `#F3EFE8` throughout; sticky header (not transparent); ink titles; subtle captions `#8A847A`.

**Layout:** Folio → H1 → deck → three tall editorial photos (uneven widths) → text link to contact.

**Images:** Living room (A), commercial suite (B), bedroom/city (C).

---

## 7. Spacing & density

| Zone | Density | Dominant colours |
|------|---------|------------------|
| Hero | Image-dominant | Photo + stone panel + ink type |
| Philosophy | Sparse | Stone + one photo |
| Project chapters | Asymmetric photo + short text | Stone or elevated + photo |
| Process / Services | Hairline lists | Stone / elevated + ink |
| Why | Typographic | Ink + light type |
| Contact | Form + type | Stone + ink button |
| Work | Photo stack | Stone + photos |

If you see purple gradients, cool grey SaaS cards, or all-dark pages except one band — that is **not** this site.

---

## 8. Motion (while browsing)

- Smooth scroll (unless reduced-motion)
- Hero pin + image crossfade + title shrink
- Photos: bottom curtain reveal; slight parallax depth
- Process: bronze line draws; steps brighten
- Desktop: magnetic black CTA; slight photo tilt on hover

---

## 9. Routes to visit

| URL | Inspect |
|-----|---------|
| `/` | Compositions 1–10 + colour shifts (elevated / inverse) |
| `/work` | Exhibition plates on stone |
| `/#services` | Services list |
| `/#philosophy` | Philosophy pause |
| `/#contact` | Closing form |

---

## 10. Pasteable brief for Claude

> Twelve Trees Elements uses a warm light palette: page `#F3EFE8`, elevated `#FAF8F4` (always with hairline edges), ink `#1C1B19`, muted `#5C5852`, subtle `#8A847A`, hairlines `#D9D2C7`, bronze `#6E5A3E`. Craft sits on a soft bronze wash; Why is full ink with a larger-than-usual Newsreader headline (~92–100px desktop). Fonts: Newsreader + Figtree (folios uppercase, quiet). Bronze numerals on Process/Services; bronze folio marks and link hovers. Commercial photo goes near full-bleed; residential stays contained. No cards, no purple — calm interiors monograph with clearer section rhythm.

### Hex cheat strip

```
bg           #F3EFE8
bg-elevated  #FAF8F4   (+ hairline borders)
bg-inverse   #1C1B19
ink          #1C1B19
ink-muted    #5C5852
ink-subtle   #8A847A
line         #D9D2C7
line-strong  #B5ADA0
accent       #6E5A3E
accent-hover #5A4932
accent-muted rgb(110 90 62 / 0.12)   // Craft band + row hover
danger       #8F2F2F
success      #3F5D45
```

### Asset gap — materials macro gallery

Need **4–6 true close-ups** (not cropped room shots): marble/stone vein, walnut or oak grain, brass/bronze hardware, woven cane or textile. Warm lighting matching existing plates. Until then, Craft remains a single media-wall image on the bronze wash — do not fake a macro grid.

---

*End of visual layout brief.*
