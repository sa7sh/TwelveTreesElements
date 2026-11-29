import { Link } from 'react-router'
import { articlePath, type Article } from '../../data/blog'
import { FolioLabel } from '../common/FolioLabel'
import { ArticleMeta } from './ArticleMeta'
import { BlogPicture } from './BlogPicture'

type Props = {
  article: Article
}

/** Editorial spread: large plate on one side, story on the other. */
export function FeaturedArticle({ article }: Props) {
  const href = articlePath(article)

  return (
    <article
      aria-labelledby="featured-article-title"
      className="group grid gap-s6 lg:grid-cols-12 lg:items-end lg:gap-s8"
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[3/2] overflow-hidden bg-line/40 lg:col-span-7"
      >
        <BlogPicture
          image={article.coverImage}
          sizes="(min-width: 1440px) 800px, (min-width: 1024px) 56vw, 100vw"
          priority
          className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
        />
      </Link>
      <div className="lg:col-span-5 lg:pb-s4">
        <FolioLabel mark>Featured · {article.category}</FolioLabel>
        <h2
          id="featured-article-title"
          className="mt-s4 font-display text-display-m leading-[1.12] font-medium tracking-[-0.01em] text-ink"
        >
          <Link to={href} className="transition-colors duration-150 hover:text-accent">
            {article.title}
          </Link>
        </h2>
        <p className="mt-s5 max-w-[48ch] font-sans text-body leading-relaxed text-ink-muted">
          {article.excerpt}
        </p>
        <ArticleMeta article={article} className="mt-s5" />
        <Link
          to={href}
          className="mt-s6 inline-flex min-h-11 items-center gap-s2 border-b border-ink pb-1 font-sans text-body-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          Read article
          <span className="sr-only">: {article.title}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
