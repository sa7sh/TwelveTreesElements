import { SITE, SOCIAL } from '../constants/site'
import {
  BLOG_PATH,
  articlePath,
  articles,
  getArticle,
  readingTime,
  wordCount,
  type Article,
} from '../data/blog'
import { ABOUT_PATH } from '../data/about'
import { ESTIMATE_PATH, ESTIMATE_PRICES_CONFIRMED } from '../data/estimate'
import { imageSrc, ogImagePath } from '../data/blog/images'
import {
  WORK_PATH,
  getWorkCategory,
  workCategories,
  workImageSrc,
  workOgImagePath,
  workPath,
  type WorkCategory,
  type WorkCategorySlug,
} from '../data/work'

/**
 * Route-level SEO: one function (`getRouteSeo`) describes every route's head.
 * The prerender step serialises it into static HTML (`renderHeadTags`) and the
 * client re-applies it on navigation (`applySeo`), so both always agree.
 */

const DEFAULT_SITE_URL = 'https://twelvetreeselements.com'

/** Canonical production origin. Never a preview / *.vercel.app URL. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')

const deployEnv = import.meta.env.VITE_DEPLOY_ENV ?? ''

/** Preview / development builds (and explicit opt-out) are never indexable. */
export const ALLOW_INDEXING =
  import.meta.env.VITE_NOINDEX !== 'true' &&
  deployEnv !== 'preview' &&
  deployEnv !== 'development'

const SITE_NAME = SITE.name
const LOGO_PATH = '/images/brand/twelve-trees-elements-logo.png'
const DEFAULT_OG = {
  path: '/images/blog/apartment-marble-living-cover-og.jpg',
  width: 1200,
  height: 630,
  alt: 'Living room with a marble TV wall and walnut panelling by Twelve Trees Elements',
}

export const BLOG_NAME = 'The Twelve Trees Journal'
export const BLOG_DESCRIPTION =
  'Interior design ideas and advice on luxury apartments, villas, space-saving 2 BHK homes and turnkey interiors in Mumbai and Navi Mumbai.'

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path === '/' ? '/' : path}`
}

type JsonLd = Record<string, unknown>

export type SeoData = {
  title: string
  description: string
  /** Path of the canonical URL; omitted for non-indexable pages. */
  canonicalPath?: string
  noindex?: boolean
  type: 'website' | 'article'
  image: { path: string; width: number; height: number; alt: string }
  article?: { publishedTime: string; modifiedTime: string; section: string }
  jsonLd?: JsonLd
}

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const BLOG_ID = `${SITE_URL}${BLOG_PATH}#blog`

/** Same wording as SITE.address, shown on the contact section and in the footer. */
const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'M13, 1st floor, APMC Market 2, Phase 2, Sector 19, Turbhe, Vashi',
  addressLocality: 'Navi Mumbai',
  addressRegion: 'Maharashtra',
  addressCountry: 'IN',
} as const

function organizationNode(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(LOGO_PATH), width: 1600, height: 1062 },
    email: SITE.email,
    telephone: SITE.phone,
    address: POSTAL_ADDRESS,
    sameAs: [SOCIAL.instagram, SOCIAL.facebook],
  }
}

function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  }
}

function breadcrumbNode(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function graph(...nodes: JsonLd[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

function articleImages(article: Article) {
  return [absoluteUrl(ogImagePath(article.coverImage)), absoluteUrl(imageSrc(article.coverImage))]
}

function blogPostingNode(article: Article): JsonLd {
  const url = absoluteUrl(articlePath(article))
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.seoDescription,
    image: articleImages(article),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: article.author
      ? article.author.type === 'Organization'
        ? { '@type': 'Organization', '@id': ORG_ID, name: article.author.name, url: `${SITE_URL}/` }
        : { '@type': 'Person', name: article.author.name }
      : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@id': BLOG_ID },
    articleSection: article.category,
    keywords: article.keywords.join(', '),
    wordCount: wordCount(article),
    timeRequired: `PT${readingTime(article)}M`,
    inLanguage: 'en-IN',
  }
}

const BUSINESS_ID = `${SITE_URL}/#business`

/** Services as published by the studio (OfferCatalog on the homepage and About). */
const SERVICES = [
  'Residential interior design',
  'Commercial interior design',
  'Turnkey interior design and execution',
  'Interior consultancy',
  'Custom furniture design and execution',
  'Modular kitchen design',
  'Complete and partial interior projects',
] as const

/**
 * The studio as a local professional service. Only published facts: no
 * opening hours, ratings, price range or coordinates.
 */
function businessNode(): JsonLd {
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: SITE.name,
    description:
      'Interior design studio in Vashi, Navi Mumbai, designing residential and commercial interiors with turnkey execution, interior consultancy and custom furniture.',
    url: `${SITE_URL}/`,
    image: absoluteUrl(DEFAULT_OG.path),
    logo: absoluteUrl(LOGO_PATH),
    telephone: SITE.phone,
    email: SITE.email,
    address: POSTAL_ADDRESS,
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Navi Mumbai' },
    ],
    parentOrganization: { '@id': ORG_ID },
    sameAs: [SOCIAL.instagram, SOCIAL.facebook],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Interior design services',
      itemListElement: SERVICES.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, provider: { '@id': BUSINESS_ID } },
      })),
    },
  }
}

const HOME_TITLE = `Luxury Interior Designer in Navi Mumbai | ${SITE_NAME}`
const HOME_DESCRIPTION =
  'Luxury interior design studio in Vashi, Navi Mumbai. Homes and commercial spaces, from first concept to turnkey execution. View our work and get in touch.'

const HOME_SEO: SeoData = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  canonicalPath: '/',
  type: 'website',
  image: DEFAULT_OG,
  jsonLd: graph(organizationNode(), websiteNode(), businessNode(), {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(DEFAULT_OG.path),
      width: DEFAULT_OG.width,
      height: DEFAULT_OG.height,
    },
  }),
}

const ABOUT_TITLE = `Interior Designers in Vashi, Navi Mumbai | ${SITE_NAME}`
const ABOUT_DESCRIPTION =
  'Meet Twelve Trees Elements, interior designers in Vashi. See our services: turnkey interiors, consultancy, custom furniture, modular kitchens and offices.'

const ABOUT_SEO: SeoData = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  canonicalPath: ABOUT_PATH,
  type: 'website',
  image: DEFAULT_OG,
  jsonLd: graph(
    organizationNode(),
    websiteNode(),
    businessNode(),
    {
      '@type': 'AboutPage',
      '@id': `${SITE_URL}${ABOUT_PATH}#webpage`,
      url: absoluteUrl(ABOUT_PATH),
      name: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': BUSINESS_ID },
    },
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'About', path: ABOUT_PATH },
    ]),
  ),
}

const ESTIMATE_SEO: SeoData = {
  title: '3 BHK Interior Design Cost Calculator, Navi Mumbai',
  description:
    'Answer six quick questions for an indicative interior design cost range for your 2 BHK, 3 BHK, villa, office or commercial space in Navi Mumbai.',
  canonicalPath: ESTIMATE_PATH,
  noindex: !ESTIMATE_PRICES_CONFIRMED,
  type: 'website',
  image: DEFAULT_OG,
  jsonLd: graph(
    organizationNode(),
    websiteNode(),
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Estimate calculator', path: ESTIMATE_PATH },
    ]),
  ),
}

const WORK_SEO: SeoData = {
  title: `Interior Design Portfolio | ${SITE_NAME}`,
  description:
    'Browse residential and commercial interior design projects by Twelve Trees Elements, a Navi Mumbai studio: homes, restaurants, salons and custom furniture.',
  canonicalPath: '/work',
  type: 'website',
  image: DEFAULT_OG,
  jsonLd: graph(
    organizationNode(),
    websiteNode(),
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}${WORK_PATH}#webpage`,
      url: absoluteUrl(WORK_PATH),
      name: 'Interior design portfolio',
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      hasPart: workCategories.map((c) => ({
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl(workPath(c))}#webpage`,
        url: absoluteUrl(workPath(c)),
        name: c.title,
      })),
    },
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
    ]),
  ),
}

/**
 * Work category page: CollectionPage whose main entity is an ImageGallery of
 * the folder's images, plus the Service it illustrates. Images carry only
 * their URL, size and visible description — no invented project records.
 */
function workCategorySeo(category: WorkCategory): SeoData {
  const path = workPath(category)
  const url = absoluteUrl(path)
  const og = workOgImagePath(category)
  // Every photograph on the page: all projects for Residential, else the gallery.
  const pageImages = categoryImages(category)
  return {
    title: category.seo.title,
    description: category.seo.description,
    canonicalPath: path,
    type: 'website',
    image: { path: og, width: 1200, height: 630, alt: category.seo.ogAlt },
    jsonLd: graph(
      organizationNode(),
      websiteNode(),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: category.seo.title,
        headline: category.headline,
        description: category.seo.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#service` },
        primaryImageOfPage: { '@id': `${url}#hero` },
        mainEntity: { '@id': `${url}#gallery` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: category.seo.serviceType,
        serviceType: category.seo.serviceType,
        description: category.intro,
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'City', name: 'Mumbai' },
          { '@type': 'City', name: 'Navi Mumbai' },
        ],
        url,
      },
      {
        '@type': 'ImageGallery',
        '@id': `${url}#gallery`,
        name: `${category.title} portfolio`,
        url,
        numberOfItems: pageImages.length,
        associatedMedia: pageImages.map((img) => ({
          '@type': 'ImageObject',
          ...(img.slug === category.hero.slug ? { '@id': `${url}#hero` } : {}),
          contentUrl: absoluteUrl(workImageSrc(img)),
          width: img.width,
          height: img.height,
          description: img.alt,
        })),
      },
      {
        ...breadcrumbNode([
          { name: 'Home', path: '/' },
          { name: 'Work', path: WORK_PATH },
          { name: category.title, path },
        ]),
        '@id': `${url}#breadcrumb`,
      },
    ),
  }
}

function blogSeo(): SeoData {
  return {
    title: `Interior Design Ideas & Advice | ${SITE_NAME}`,
    description: BLOG_DESCRIPTION,
    canonicalPath: BLOG_PATH,
    type: 'website',
    image: DEFAULT_OG,
    jsonLd: graph(
      organizationNode(),
      websiteNode(),
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        url: absoluteUrl(BLOG_PATH),
        name: BLOG_NAME,
        description: BLOG_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': WEBSITE_ID },
        blogPost: articles.map((a) => ({
          '@type': 'BlogPosting',
          '@id': `${absoluteUrl(articlePath(a))}#article`,
          headline: a.title,
          url: absoluteUrl(articlePath(a)),
          datePublished: a.publishedAt,
          dateModified: a.updatedAt,
          image: absoluteUrl(ogImagePath(a.coverImage)),
        })),
      },
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: BLOG_PATH },
      ]),
    ),
  }
}

/** Append the brand only while the title stays within typical SERP width. */
function withBrand(title: string) {
  const full = `${title} | ${SITE_NAME}`
  return full.length <= 65 ? full : title
}

function articleSeo(article: Article): SeoData {
  const og = article.coverImage.og
  return {
    title: withBrand(article.seoTitle),
    description: article.seoDescription,
    canonicalPath: articlePath(article),
    type: 'article',
    image: {
      path: ogImagePath(article.coverImage),
      width: og ? 1200 : article.coverImage.width,
      height: og ? 630 : article.coverImage.height,
      alt: article.coverImage.alt,
    },
    article: {
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
    },
    jsonLd: graph(
      organizationNode(),
      websiteNode(),
      blogPostingNode(article),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: BLOG_PATH },
        { name: article.title, path: articlePath(article) },
      ]),
    ),
  }
}

export const NOT_FOUND_SEO: SeoData = {
  title: `Page not found | ${SITE_NAME}`,
  description: 'The page you were looking for could not be found.',
  noindex: true,
  type: 'website',
  image: DEFAULT_OG,
}

export function normalizePath(pathname: string) {
  const p = pathname.split(/[?#]/)[0] || '/'
  return p.length > 1 ? p.replace(/\/+$/, '') : '/'
}

export function getRouteSeo(pathname: string): SeoData {
  const path = normalizePath(pathname)
  if (path === '/') return HOME_SEO
  if (path === ABOUT_PATH) return ABOUT_SEO
  if (path === ESTIMATE_PATH) return ESTIMATE_SEO
  if (path === WORK_PATH) return WORK_SEO
  if (path.startsWith(`${WORK_PATH}/`)) {
    const category = getWorkCategory(path.slice(WORK_PATH.length + 1))
    return category ? workCategorySeo(category) : NOT_FOUND_SEO
  }
  if (path === BLOG_PATH) return blogSeo()
  if (path.startsWith(`${BLOG_PATH}/`)) {
    const article = getArticle(path.slice(BLOG_PATH.length + 1))
    return article ? articleSeo(article) : NOT_FOUND_SEO
  }
  return NOT_FOUND_SEO
}

/* ------------------------------------------------------------------ */
/* Head tag model shared by the prerenderer (string) and client (DOM)  */
/* ------------------------------------------------------------------ */

type HeadTag =
  | { tag: 'meta'; attrs: Record<string, string> }
  | { tag: 'link'; attrs: Record<string, string> }
  | { tag: 'script'; attrs: Record<string, string>; content: string }

function headTags(seo: SeoData): HeadTag[] {
  const indexable = ALLOW_INDEXING && !seo.noindex
  const canonical = seo.canonicalPath ? absoluteUrl(seo.canonicalPath) : undefined
  const image = absoluteUrl(seo.image.path)
  const meta = (key: 'name' | 'property', k: string, content: string): HeadTag => ({
    tag: 'meta',
    attrs: { [key]: k, content },
  })

  const tags: HeadTag[] = [
    meta('name', 'description', seo.description),
    meta(
      'name',
      'robots',
      indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow',
    ),
  ]
  if (canonical && indexable) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: canonical } })

  tags.push(
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:type', seo.type),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
  )
  if (canonical) tags.push(meta('property', 'og:url', canonical))
  tags.push(
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', String(seo.image.width)),
    meta('property', 'og:image:height', String(seo.image.height)),
    meta('property', 'og:image:alt', seo.image.alt),
  )
  if (seo.article) {
    tags.push(
      meta('property', 'article:published_time', seo.article.publishedTime),
      meta('property', 'article:modified_time', seo.article.modifiedTime),
      meta('property', 'article:section', seo.article.section),
    )
  }
  tags.push(
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', seo.image.alt),
  )
  if (seo.jsonLd) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      // Escape `<` so content can never close the script element.
      content: JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c'),
    })
  }
  return tags
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Static HTML for the prerenderer. Every managed tag carries `data-seo`. */
export function renderHeadTags(seo: SeoData) {
  const lines = [`<title>${escapeHtml(seo.title)}</title>`]
  for (const t of headTags(seo)) {
    const attrs = Object.entries({ ...t.attrs, 'data-seo': '' })
      .map(([k, v]) => (v === '' ? k : `${k}="${escapeAttr(v)}"`))
      .join(' ')
    lines.push(t.tag === 'script' ? `<script ${attrs}>${t.content}</script>` : `<${t.tag} ${attrs} />`)
  }
  return lines.join('\n    ')
}

/** Client: replace managed head tags after in-app navigation. Idempotent. */
export function applySeo(seo: SeoData) {
  if (typeof document === 'undefined') return
  document.title = seo.title
  document.head
    .querySelectorAll('[data-seo], meta[name="description"]')
    .forEach((el) => el.remove())
  for (const t of headTags(seo)) {
    const el = document.createElement(t.tag)
    Object.entries(t.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    el.setAttribute('data-seo', '')
    if (t.tag === 'script') el.textContent = t.content
    document.head.appendChild(el)
  }
}

/* ------------------------------------------------------------------ */
/* Crawl files                                                          */
/* ------------------------------------------------------------------ */

/**
 * When the visible content of each page last changed in a way readers would
 * notice. Update the date with the page: search engines stop trusting lastmod
 * when it moves without a real change. Blog dates come from the articles.
 */
const PAGE_UPDATED = {
  home: '2026-12-25',
  about: '2026-12-25',
  estimate: '2026-12-25',
  work: '2026-12-25',
} as const

const WORK_UPDATED: Record<WorkCategorySlug, string> = {
  residential: '2026-12-25',
  commercial: '2026-12-25',
  'bespoke-furniture': '2026-12-25',
}

function latestDate(...dates: string[]) {
  return dates.reduce((max, d) => (Date.parse(d) > Date.parse(max) ? d : max))
}

/** Canonical, indexable routes for the sitemap and prerenderer. */
export function indexableRoutes(): { path: string; lastmod: string }[] {
  const articleDates = articles.map((a) => a.updatedAt)
  return [
    // The homepage previews the Journal, so a new article changes it too.
    { path: '/', lastmod: latestDate(PAGE_UPDATED.home, ...articleDates) },
    { path: ABOUT_PATH, lastmod: PAGE_UPDATED.about },
    { path: WORK_PATH, lastmod: PAGE_UPDATED.work },
    ...workCategories.map((c) => ({ path: workPath(c), lastmod: WORK_UPDATED[c.slug] })),
    ...(ESTIMATE_PRICES_CONFIRMED ? [{ path: ESTIMATE_PATH, lastmod: PAGE_UPDATED.estimate }] : []),
    { path: BLOG_PATH, lastmod: latestDate(...articleDates) },
    ...articles.map((a) => ({ path: articlePath(a), lastmod: a.updatedAt })),
  ]
}

/** Pages that work and are prerendered, but are kept out of search and the sitemap. */
export function unlistedRoutes(): string[] {
  return ESTIMATE_PRICES_CONFIRMED ? [] : [ESTIMATE_PATH]
}

/** Every photograph shown on a work category page. */
function categoryImages(category: WorkCategory) {
  return category.showcase?.projects.flatMap((p) => p.images) ?? category.images
}

/**
 * Photographs to list for a page, as site paths. Articles and work categories
 * list their own images (not the thumbnails linking elsewhere); other pages
 * list the photographs found in their prerendered `<main>`.
 */
function sitemapImages(path: string, html: string): string[] {
  const article = articles.find((a) => articlePath(a) === path)
  const category = workCategories.find((c) => workPath(c) === path)
  let images: string[]
  if (article) {
    images = [
      imageSrc(article.coverImage),
      ...article.content.flatMap((b) => (b.type === 'image' ? [imageSrc(b.image)] : [])),
    ]
  } else if (category) {
    images = categoryImages(category).map((img) => workImageSrc(img))
  } else {
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? ''
    images = [...main.matchAll(/<img [^>]*?\bsrc="(\/images\/[^"]+)"/g)].map((m) => m[1])
  }
  return [...new Set(images)]
}

export type SitemapEntry = { path: string; lastmod: string; images: string[] }

/** Sitemap entries for the prerendered pages (`html` by route path). */
export function sitemapEntries(html: ReadonlyMap<string, string>): SitemapEntry[] {
  return indexableRoutes().map((r) => ({ ...r, images: sitemapImages(r.path, html.get(r.path) ?? '') }))
}

/**
 * XML sitemap with the image extension. `priority` and `changefreq` are left
 * out on purpose: Google ignores both.
 */
export function renderSitemap(entries: readonly SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      '  <url>',
      `    <loc>${escapeHtml(absoluteUrl(e.path))}</loc>`,
      `    <lastmod>${e.lastmod}</lastmod>`,
      ...e.images.map(
        (src) => `    <image:image><image:loc>${escapeHtml(absoluteUrl(src))}</image:loc></image:image>`,
      ),
      '  </url>',
    ].join('\n'),
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export function renderRobots() {
  if (!ALLOW_INDEXING) return 'User-agent: *\nDisallow: /\n'
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
}
