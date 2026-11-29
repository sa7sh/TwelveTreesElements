import { formatDate, readingTime, type Article } from '../../data/blog'

type Props = {
  article: Article
  className?: string
}

/** Publication date · reading time, as used on cards and the featured story. */
export function ArticleMeta({ article, className = '' }: Props) {
  return (
    <p className={`font-sans text-caption text-ink-subtle ${className}`.trim()}>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      <span aria-hidden="true" className="mx-s2">
        ·
      </span>
      {readingTime(article)} min read
    </p>
  )
}
