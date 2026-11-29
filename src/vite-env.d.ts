/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Canonical production origin, e.g. https://twelvetreeselements.com (no trailing slash). */
  readonly VITE_SITE_URL?: string
  /** Set to "true" to emit noindex on every page of this build. */
  readonly VITE_NOINDEX?: string
  /** Injected from VERCEL_ENV at build time: production | preview | development. */
  readonly VITE_DEPLOY_ENV?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
