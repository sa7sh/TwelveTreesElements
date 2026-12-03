/**
 * Build-time prerender for crawlable Blog pages.
 *
 * Runs after `vite build` (client → dist/) and `vite build --ssr` (→ dist-ssr/).
 *  - /, /blog, every /blog/:slug and every /work/:category → full HTML body + route head (hydrated on load)
 *  - /work                        → route head only (body still client-rendered)
 *  - 404.html                     → prerendered "article not found" (noindex)
 *  - sitemap.xml, robots.txt      → generated from the same article data
 *
 * Usage: node scripts/prerender.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const server = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const DEFAULT_HEAD = /\s*<meta\s+name="description"[\s\S]*?\/>|\s*<title>[\s\S]*?<\/title>/g

// React 19 emits resource hints (e.g. LCP image preloads) at the start of the
// rendered string; they belong in <head>, not inside the hydration root.
const LEADING_HINTS = /^(?:<link [^>]*rel="preload"[^>]*\/>)+/

function page(path, { body = '' } = {}) {
  const hints = body.match(LEADING_HINTS)?.[0] ?? ''
  const markup = body.slice(hints.length)
  const head = [server.renderHeadTags(server.getRouteSeo(path)), ...hints.split(/(?<=\/>)/).filter(Boolean)]
    .join('\n    ')
  return template
    .replace(DEFAULT_HEAD, '')
    .replace('</head>', `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
}

async function write(relPath, html) {
  const file = join(dist, relPath)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`  prerendered  ${relPath}`)
}

/** `/blog/x` → `blog/x.html` (Vercel cleanUrls) and `blog/x/index.html` (directory hosts). */
function outFiles(path) {
  return path === '/' ? ['index.html'] : [`${path.slice(1)}.html`, join(path.slice(1), 'index.html')]
}

const fullRender = (path) =>
  path === '/' || path === '/blog' || path.startsWith('/blog/') || path.startsWith('/work/')

console.log(`Prerendering (site: ${server.SITE_URL}, indexable: ${server.ALLOW_INDEXING})`)

for (const { path } of server.indexableRoutes()) {
  const html = page(path, { body: fullRender(path) ? server.render(path) : '' })
  for (const file of outFiles(path)) await write(file, html)
}

// Unknown /blog/* slugs fall through to Vercel's 404.html with a real 404 status.
const missing = '/blog/__not-found__'
await write('404.html', page(missing, { body: server.render(missing) }))

await write('sitemap.xml', server.renderSitemap())
await write('robots.txt', server.renderRobots())

// Guard: the redirect table in vercel.json must cover every legacy URL.
const vercel = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'))
const missingRedirects = server.legacyRedirects().filter(
  ({ from, to }) => !vercel.redirects?.some((r) => r.source === from && r.destination === to),
)
if (missingRedirects.length) {
  console.error('vercel.json is missing legacy redirects:', missingRedirects)
  process.exit(1)
}
