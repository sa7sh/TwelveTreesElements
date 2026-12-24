import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { FolioLabel } from '../components/common/FolioLabel'
import { SectionShell } from '../components/layout/SectionShell'
import { ArticleCard } from '../components/blog/ArticleCard'
import { ArticleFilters, type CategoryFilter } from '../components/blog/ArticleFilters'
import { FeaturedArticle } from '../components/blog/FeaturedArticle'
import { articles, blogCategories, getFeaturedArticle, type Article } from '../data/blog'
import { useHashScroll } from '../hooks/useHashScroll'
import { BLOG_NAME } from '../lib/seo'

function searchText(article: Article) {
  return [article.title, article.excerpt, article.category, ...article.keywords]
    .join(' ')
    .toLowerCase()
}

const searchIndex = new Map(articles.map((a) => [a.slug, searchText(a)]))

const categoryCounts: Partial<Record<CategoryFilter, number>> = {
  All: articles.length,
  ...Object.fromEntries(
    blogCategories.map((c) => [c, articles.filter((a) => a.category === c).length]),
  ),
}

/** `/blog#design-ideas` opens the list filtered to that category. */
const categoryId = (c: string) => c.toLowerCase().replaceAll(' ', '-')

function matches(article: Article, tokens: string[]) {
  const haystack = searchIndex.get(article.slug) ?? ''
  return tokens.every((token) => haystack.includes(token))
}

export function BlogPage() {
  const featured = getFeaturedArticle()
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [query, setQuery] = useState('')
  const { hash, key } = useLocation()
  useHashScroll()

  // After mount, so the first render still matches the prerendered page.
  // `key` changes on every click, so repeating a link applies its filter again.
  useEffect(() => {
    const linked = blogCategories.find((c) => `#${categoryId(c)}` === hash)
    if (!linked) return
    const timer = window.setTimeout(() => {
      setCategory(linked)
      setQuery('')
    })
    return () => window.clearTimeout(timer)
  }, [hash, key])

  const deferredQuery = useDeferredValue(query)

  const tokens = useMemo(
    () => deferredQuery.toLowerCase().split(/\s+/).filter(Boolean),
    [deferredQuery],
  )
  const browsing = category === 'All' && tokens.length === 0

  const visible = useMemo(
    () =>
      articles.filter(
        (a) =>
          // The featured story already leads the page; repeat it only when filtering.
          (!browsing || a.slug !== featured.slug) &&
          (category === 'All' || a.category === category) &&
          matches(a, tokens),
      ),
    [browsing, category, featured.slug, tokens],
  )

  function reset() {
    setCategory('All')
    setQuery('')
  }

  return (
    <main id="main">
      <SectionShell width="wide" className="pt-s7 md:pt-s8" ariaLabelledby="blog-heading">
        <div className="max-w-[56rem]">
          <FolioLabel mark>{BLOG_NAME}</FolioLabel>
          <h1
            id="blog-heading"
            className="mt-s4 font-display text-display-l leading-[1.08] font-medium tracking-[-0.02em] text-ink"
          >
            Interior design ideas and advice for your home
          </h1>
          <p className="mt-s5 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted">
            Studio insights on luxury homes, smart space planning, materials, and
            turnkey interiors across Mumbai and Navi Mumbai.
          </p>
        </div>
      </SectionShell>

      <SectionShell width="wide" className="mt-s8 md:mt-s9" ariaLabelledby="featured-article-title">
        <FeaturedArticle article={featured} />
      </SectionShell>

      <SectionShell
        width="wide"
        className="mt-s10 pb-nav-safe md:pb-s10"
        ariaLabelledby="all-articles-heading"
      >
        {blogCategories.map((c) => (
          <span key={c} id={categoryId(c)} aria-hidden="true" className="block" />
        ))}
        <div className="flex flex-wrap items-baseline justify-between gap-s4">
          <h2
            id="all-articles-heading"
            className="font-display text-display-m font-medium tracking-[-0.01em] text-ink"
          >
            All articles
          </h2>
          <p className="font-sans text-caption text-ink-subtle" aria-live="polite">
            {browsing
              ? `${articles.length} articles`
              : `${visible.length} ${visible.length === 1 ? 'article' : 'articles'} found`}
          </p>
        </div>

        <div className="mt-s6">
          <ArticleFilters
            categories={blogCategories}
            active={category}
            counts={categoryCounts}
            onCategoryChange={setCategory}
            query={query}
            onQueryChange={setQuery}
          />
        </div>

        {visible.length > 0 ? (
          <div className="mt-s8 grid gap-x-s6 gap-y-s9 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="mt-s8 border border-line bg-bg-elevated px-s5 py-s8 text-center">
            <p className="font-display text-title text-ink">No articles match your search.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-s4 inline-flex min-h-11 items-center font-sans text-body-sm text-ink underline underline-offset-4 hover:text-accent"
            >
              Clear filters
            </button>
          </div>
        )}
      </SectionShell>
    </main>
  )
}
