# Routing & v1 IA — Twelve Trees Elements

**Status:** Implemented (2026-07-28)  
**Phase:** React Router foundation (before full Work page HF)  
**Depends on:** Frozen homepage HF · C01/C02 chrome · `decisions.md`  
**Out of scope this phase:** Full Work index design · case studies · contact backend · SEO meta per route polish · animated route transitions

---

## 1. Goal

Introduce real multipage navigation without redesigning approved homepage sections. Unlock `/work` as a route shell so CTAs and chrome stop relying only on in-page hashes for Work.

---

## 2. Locked decisions

| Decision | Choice |
|----------|--------|
| v1 sitemap | **A — Minimal multipage:** `/` Home · `/work` Work stub |
| Cross-page primary links | **1 — Always Home anchors:** Services `/#services` · About `/#philosophy` · Contact `/#contact` |
| Implementation | **Approach A:** `react-router` + shared chrome layout |
| Contact page | None in v1 — Contact remains homepage section |
| About / Services pages | None in v1 — homepage sections only |
| Work page this phase | Minimal stub only (no fake project grid) |
| Unknown routes | Redirect to `/` |
| Route motion | Instant swap; optional MDS fade deferred |
| Router API | `react-router` (v7) with `BrowserRouter` / data-router equivalent suitable for Vite SPA |

---

## 3. Route table

| Path | Page | Notes |
|------|------|--------|
| `/` | `HomePage` | Existing eight-section homepage |
| `/work` | `WorkPage` | Stub: folio + title + one sentence + link to `/` |
| `*` | → `/` | Catch-all redirect |

### Hash targets on Home (unchanged section ids)

| Nav label | Target |
|-----------|--------|
| Services | `/#services` |
| About | `/#philosophy` |
| Contact | `/#contact` |
| Work | `/work` |
| Wordmark / Home | `/` or `/#hero` |

---

## 4. Chrome & navigation behavior

- **Shared layout** wraps all routes: SkipLink, SiteHeader, MobileBottomNav; Footer may live in layout or per-page — prefer **layout** so Work stub isn’t chrome-orphaned.
- Replace raw `<a href>` for internal routes with React Router `Link` / `NavLink`.
- `aria-current="page"` on Work when path is `/work`; on Home wordmark when path is `/`.
- Mobile bottom nav: Home `/` · Work `/work` · Services `/#services` · Contact `/#contact`.
- Homepage CTAs (“View selected work”, “View all work”, Philosophy “Selected work”) → `/work`.
- Tel/mailto links remain native anchors.

### Hash scroll

When landing on `/` with a hash (including navigations from `/work`):

1. After Home mount (and images/layout settle lightly), `scrollIntoView` on `#id` if present.
2. Respect `prefers-reduced-motion`: `behavior: 'auto'` when reduced; otherwise `smooth` is acceptable for hash jumps.
3. Do not invent intermediate splash transitions.

---

## 5. Work stub content (temporary)

Monographic calm; design tokens only.

- Folio: `Work`
- Heading: short title (e.g. “Selected interiors”)
- One body sentence: portfolio index coming / selected rooms live on the homepage for now
- TextLink: “Back to home” → `/`
- Optional secondary TextLink: “View homepage selection” → `/#featured-projects`
- **No** placeholder project cards, filters, or fake case studies
- Spacing: `space-10` vertical rests; reuse FolioLabel, SectionShell, TextLink

Full Work HF is a **later** phase after this foundation.

---

## 6. File / module plan

| File | Role |
|------|------|
| `src/App.tsx` | Router provider + routes |
| `src/components/layout/AppLayout.tsx` (new) | Shared chrome outlet |
| `src/pages/HomePage.tsx` | Home only (chrome lifted out) |
| `src/pages/WorkPage.tsx` (new) | Stub |
| `src/constants/site.ts` | NAV hrefs updated to routes/hashes above |
| `src/hooks/useHashScroll.ts` (new) | Home hash scroll helper |
| `src/components/layout/SiteChrome.tsx` | Use `Link`/`NavLink`; active states |
| Vite / host | SPA fallback to `index.html` documented for later deploy |

Dependency: add `react-router` (current React 19–compatible major).

---

## 7. Non-goals / explicit deferrals

- Work index art direction / HF  
- Per-project routes (`/work/:slug`)  
- Separate `/contact`, `/about`, `/services`  
- CMS  
- Path aliases `@/` (still pending ADR)  
- Animated route transitions  

---

## 8. Acceptance criteria

- [ ] `/` and `/work` render via React Router  
- [ ] Shared header + mobile nav work on both  
- [ ] Work / Services / About / Contact links match §3–4  
- [ ] Hash links from `/work` scroll to the correct Home section  
- [ ] Homepage Work CTAs go to `/work`  
- [ ] Work stub has no fake portfolio grid  
- [ ] `npm run build` passes  
- [ ] ADR-006 + this spec referenced from `decisions.md`  

---

## 9. Approval

Conversational approval: **2026-07-28** (IA A · cross-links 1 · approach A).  

**Please review this file.** Reply **spec approved** to proceed to the implementation plan and coding; request edits if anything is wrong.
