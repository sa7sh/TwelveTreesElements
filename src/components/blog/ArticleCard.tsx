import { Link } from 'react-router'
import { articlePath, type Article } from '../../data/blog'
import { ArticleMeta } from './ArticleMeta'
import { BlogPicture } from './BlogPicture'

type Props = {
  article: Article
  headingLevel?: 'h2' | 'h3'
}

/**
 * Editorial card. The title link is stretched over the whole card so the card
 * is one large target with a single, meaningful link for assistive tech.
 */
export function ArticleCard({ article, headingLevel = 'h3' }: Props) {
  const Heading = headingLevel

  return (
    <article className="group relative flex flex-col">
      <div className="aspect-[3/2] overflow-hidden bg-line/40">
        <BlogPicture
          image={article.coverImage}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col pt-s5">
        <p className="font-sans text-caption font-medium tracking-[0.08em] text-accent uppercase">
          {article.category}
        </p>
        <Heading className="mt-s3 font-display text-title leading-snug font-medium text-ink">
          <Link
            to={articlePath(article)}
            className="transition-colors duration-150 after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="mt-s3 mb-s5 line-clamp-3 font-sans text-body-sm leading-relaxed text-ink-muted">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-s4 border-t border-line pt-s4">
          <ArticleMeta article={article} />
          <span
            aria-hidden="true"
            className="font-sans text-caption font-medium text-ink underline-offset-4 group-hover:text-accent group-hover:underline"
          >
            Read more
          </span>
        </div>
      </div>
    </article>
  )
}
