# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Blog (`/blog`)

Articles live in `src/data/blog/articles/*.ts` and are registered in `src/data/blog/index.ts`. That one list feeds the listing, `/blog/:slug` pages, related articles, JSON-LD, the prerendered HTML and `sitemap.xml`.

**Add an article:** create a file in `src/data/blog/articles/`, add it to the list in `index.ts`, and add images (see below). If it replaces an old URL, put the old path in `legacyPaths` **and** add a matching 301 in `vercel.json` (the build fails if one is missing).

**Images:** source photos sit in `12t/`. Map them in `scripts/optimize-blog-images.py`, run `python -I scripts/optimize-blog-images.py`, then declare sizes in `src/data/blog/images.ts`. The script outputs responsive WebP files plus a 1200×630 social image to `public/images/blog/`.

**Build:** `npm run build` builds the client, builds an SSR bundle (`dist-ssr/`), then runs `scripts/prerender.mjs`. That script writes full HTML for every blog route, route-level `<head>` tags for `/` and `/work`, plus `404.html`, `sitemap.xml` and `robots.txt`.

**Environment:**

| Variable | Purpose |
|----------|---------|
| `VITE_SITE_URL` | Canonical production origin used for canonicals, OG URLs, JSON-LD and the sitemap. Defaults to `https://twelvetreeselements.com`. |
| `VITE_NOINDEX=true` | Force `noindex` for a build. |
| `VERCEL_ENV` | Set by Vercel. `preview` builds are automatically `noindex`. `*.vercel.app` hosts also get an `X-Robots-Tag: noindex` header (see `vercel.json`). |

## Work (`/work/residential`, `/work/commercial`, `/work/bespoke-furniture`)

One template (`src/pages/WorkCategoryPage.tsx`) renders all three pages from `src/data/work/categories.ts` (copy, hero/preview choices, alt text, SEO). The gallery (`src/components/work/PortfolioGallery.tsx` + `GalleryLightbox.tsx`) is shared; image counts come from the folders, nothing is hard-coded.

**Images:** source photos stay untouched in `RESIDENTIAL/`, `COMMERCIAL/` and `BESPOKE FURNITURE/` (project subfolders are optional; their names become captions via `projects` in `categories.ts`). Run `python -I scripts/optimize-work-images.py` to export 200/480/960/1600px WebP variants and a 1200×630 `og.jpg` per category to `public/images/work/`, and to rewrite `src/data/work/manifest.generated.json`. New files appear as `<project>-<nn>`; add their alt text in `categories.ts`. Videos are skipped. `SELECTION` in the script picks the curated main-gallery subset (`gallery: true` in the manifest); every image is still exported.

**Project showcase (Residential):** the "Explore each home in full" section lists every folder in the category's `projects` map, using all of that folder's images in natural filename order, each opening the shared lightbox. Copy and cover images live in `showcase` in `categories.ts`. To add a residence, drop its folder in `RESIDENTIAL/`, add it to `projects` (and optionally `showcase.covers`), run the script and add alt text.

**Add a category:** add a folder to `CATEGORIES` in the script, an entry to `categories.ts`, a slug to `WorkCategorySlug`, and a link to `WORK_NAV` in `src/constants/site.ts`. Routes, sitemap, prerendering and JSON-LD pick it up automatically.
