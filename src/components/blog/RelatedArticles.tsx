import type { Article } from '../../data/blog'
import { FolioLabel } from '../common/FolioLabel'
import { ArticleCard } from './ArticleCard'

export function RelatedArticles({ articles }: { articles: readonly Article[] }) {
  if (articles.length === 0) return null

  return (
    <section aria-labelledby="related-heading">
      <FolioLabel mark>Continue reading</FolioLabel>
      <h2
        id="related-heading"
        className="mt-s3 font-display text-display-m font-medium tracking-[-0.01em] text-ink"
      >
        Related articles
      </h2>
      <div className="mt-s7 grid gap-x-s6 gap-y-s8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}
