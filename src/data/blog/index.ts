import { chooseLuxuryInteriorDesigner } from './articles/choose-luxury-interior-designer'
import { hiringLuxuryDesignerWorthIt } from './articles/hiring-luxury-interior-designer-worth-it'
import { luxuryApartmentIdeas } from './articles/luxury-apartment-interior-design-ideas'
import { luxuryTrends2026 } from './articles/luxury-interior-design-trends-2026'
import { luxuryVillaIdeas } from './articles/luxury-villa-interior-design-ideas'
import { spaceSaving2Bhk } from './articles/space-saving-2-bhk-interior-design-ideas'
import { turnkeyInteriorDesign } from './articles/turnkey-interior-design-luxury-homes'
import type { Article, ArticleBlock, BlogCategory } from './types'

export type { Article, ArticleBlock, BlogCategory, BlogImage } from './types'

/**
 * Single source of truth for the Blog. To publish a new article, add a file
 * in ./articles and list it here, the listing, detail route, related
 * articles, prerendered HTML and sitemap all pick it up automatically.
 */
const allArticles: readonly Article[] = [
  spaceSaving2Bhk,
  luxuryVillaIdeas,
  luxuryApartmentIdeas,
  turnkeyInteriorDesign,
  chooseLuxuryInteriorDesigner,
  hiringLuxuryDesignerWorthIt,
  luxuryTrends2026,
]

/** Newest first. */
export const articles: readonly Article[] = [...allArticles].sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
)

export const BLOG_PATH = '/blog'

export function articlePath(article: Pick<Article, 'slug'>) {
  return `${BLOG_PATH}/${article.slug}`
}

export function getArticle(slug: string | undefined) {
  return slug ? articles.find((a) => a.slug === slug) : undefined
}

export function getFeaturedArticle() {
  return articles.find((a) => a.featured) ?? articles[0]
}

/** Categories in use, in a stable editorial order. */
export const blogCategories: readonly BlogCategory[] = (
  ['Design Ideas', 'Working with a Designer', 'Trends'] as const
).filter((c) => articles.some((a) => a.category === c))

/** Manual picks first, then same-category, then newest, never the article itself. */
export function getRelatedArticles(article: Article, limit = 3) {
  const picked: Article[] = []
  const add = (a: Article | undefined) => {
    if (a && a.slug !== article.slug && !picked.includes(a)) picked.push(a)
  }
  article.related?.forEach((slug) => add(getArticle(slug)))
  articles.filter((a) => a.category === article.category).forEach(add)
  articles.forEach(add)
  return picked.slice(0, limit)
}

/** Strip the inline `[label](href)` link markup used inside article text. */
export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
}

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case 'ul':
    case 'ol':
      return block.items.join(' ')
    case 'image':
      return block.caption ?? ''
    case 'callout':
      return `${block.title ?? ''} ${block.text}`
    default:
      return block.text
  }
}

/** Stable anchor id for a body heading, so sections can be deep-linked. */
export function headingId(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/** Top-level (H2) sections, for the "In this article" navigation. */
export function articleSections(article: Article) {
  return article.content
    .filter((b): b is Extract<ArticleBlock, { type: 'h2' }> => b.type === 'h2')
    .map((b) => ({ id: headingId(b.text), title: b.text }))
}

export function wordCount(article: Article) {
  const text = [...article.intro, ...article.content.map(blockText)].map(plainText).join(' ')
  return text.split(/\s+/).filter(Boolean).length
}

/** Estimated minutes at ~200 words per minute. */
export function readingTime(article: Article) {
  return Math.max(1, Math.round(wordCount(article) / 200))
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Deterministic (UTC) so prerendered and hydrated output match. */
export function formatDate(iso: string) {
  return dateFormatter.format(new Date(iso))
}

/** True when the update is a meaningful day later than publication. */
export function wasUpdated(article: Article) {
  return article.updatedAt.slice(0, 10) !== article.publishedAt.slice(0, 10)
}

/** Old WordPress paths → new canonical paths (used for 301s). */
export function legacyRedirects() {
  return articles.flatMap((a) =>
    (a.legacyPaths ?? []).map((from) => ({ from, to: articlePath(a) })),
  )
}
