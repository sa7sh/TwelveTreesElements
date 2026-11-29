import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './routes'

export {
  getRouteSeo,
  indexableRoutes,
  renderHeadTags,
  renderRobots,
  renderSitemap,
  SITE_URL,
  ALLOW_INDEXING,
} from './lib/seo'
export { articles, articlePath, legacyRedirects } from './data/blog'

/** Build-time render of a route to HTML (used by scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
