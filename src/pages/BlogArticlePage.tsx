import { Link, useParams } from 'react-router'
import { TextLink } from '../components/common/TextLink'
import { FolioLabel } from '../components/common/FolioLabel'
import { SectionShell } from '../components/layout/SectionShell'
import { ArticleBody } from '../components/blog/ArticleBody'
import { BlogPicture } from '../components/blog/BlogPicture'
import { Breadcrumbs } from '../components/blog/Breadcrumbs'
import { RelatedArticles } from '../components/blog/RelatedArticles'
import {
  BLOG_PATH,
  formatDate,
  getArticle,
  getRelatedArticles,
  readingTime,
  wasUpdated,
} from '../data/blog'

function ArticleNotFound() {
  return (
    <main id="main">
      <SectionShell width="text" className="pt-s10 pb-nav-safe md:pb-s10" ariaLabelledby="nf-heading">
        <FolioLabel mark>Blog</FolioLabel>
        <h1 id="nf-heading" className="mt-s4 font-display text-display-m font-medium text-ink">
          This article could not be found
        </h1>
        <p className="mt-s5 font-sans text-body text-ink-muted">
          It may have moved, or the link may be mistyped. Browse every article in the
          journal instead.
        </p>
        <div className="mt-s6">
          <TextLink href={BLOG_PATH}>Back to the Blog</TextLink>
        </div>
      </SectionShell>
    </main>
  )
}

export function BlogArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)

  if (!article) return <ArticleNotFound />

  const related = getRelatedArticles(article)
  const updated = wasUpdated(article)

  return (
    <main id="main">
      <article aria-labelledby="article-title">
        <SectionShell as="div" width="default" className="pt-s6 md:pt-s8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: BLOG_PATH },
              { label: article.title },
            ]}
          />
        </SectionShell>

        <header>
          <SectionShell as="div" width="default" className="pt-s6 md:pt-s8">
            <div className="max-w-[52rem]">
              <FolioLabel mark className="text-accent">
                {article.category}
              </FolioLabel>
              <h1
                id="article-title"
                className="mt-s4 font-display text-[1.75rem] leading-[1.12] font-medium tracking-[-0.02em] text-balance text-ink sm:text-display-l sm:leading-[1.08]"
              >
                {article.title}
              </h1>
              <p className="mt-s5 max-w-[60ch] font-sans text-body leading-relaxed text-ink-muted">
                {article.excerpt}
              </p>
              <dl className="mt-s6 flex flex-wrap gap-x-s6 gap-y-s3 border-t border-line pt-s4 font-sans text-caption text-ink-subtle">
                {article.author ? (
                  <div className="flex gap-s2">
                    <dt>By</dt>
                    <dd className="text-ink-muted">{article.author.name}</dd>
                  </div>
                ) : null}
                <div className="flex gap-s2">
                  <dt>Published</dt>
                  <dd className="text-ink-muted">
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                  </dd>
                </div>
                {updated ? (
                  <div className="flex gap-s2">
                    <dt>Updated</dt>
                    <dd className="text-ink-muted">
                      <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                    </dd>
                  </div>
                ) : null}
                <div className="flex gap-s2">
                  <dt className="sr-only">Reading time</dt>
                  <dd className="text-ink-muted">{readingTime(article)} min read</dd>
                </div>
              </dl>
            </div>
          </SectionShell>

          <SectionShell as="div" width="default" className="mt-s7 md:mt-s8">
            <figure className="aspect-[3/2] overflow-hidden bg-line/40 lg:aspect-[16/9]">
              <BlogPicture
                image={article.coverImage}
                sizes="(min-width: 1152px) 1088px, 100vw"
                priority
                className="img-cover"
              />
            </figure>
          </SectionShell>
        </header>

        <SectionShell as="div" width="text" className="mt-s8 md:mt-s9">
          <ArticleBody intro={article.intro} blocks={article.content} />
        </SectionShell>

        <footer>
          <SectionShell as="div" width="text" className="mt-s9">
            <div className="section-accent-wash px-s5 py-s7 md:px-s7">
              <FolioLabel mark>Twelve Trees Elements</FolioLabel>
              <p className="mt-s4 font-display text-title leading-snug font-medium text-ink">
                Planning a home in Mumbai or Navi Mumbai?
              </p>
              <p className="mt-s3 font-sans text-body-sm leading-relaxed text-ink-muted">
                We design and deliver residential and commercial interiors, from first
                concept to final handover.
              </p>
              <div className="mt-s5 flex flex-wrap gap-x-s6 gap-y-s1">
                <TextLink href="/#contact">Start a conversation</TextLink>
                <TextLink href="/#services">Explore our services</TextLink>
                <TextLink href="/work">See selected work</TextLink>
              </div>
            </div>
            <Link
              to={BLOG_PATH}
              className="mt-s7 inline-flex min-h-11 items-center gap-s2 font-sans text-body-sm text-ink underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
            >
              <span aria-hidden="true">←</span> Back to all articles
            </Link>
          </SectionShell>
        </footer>
      </article>

      <SectionShell
        as="div"
        width="wide"
        className="mt-s10 border-t border-line pt-s9 pb-nav-safe md:pb-s10"
      >
        <RelatedArticles articles={related} />
      </SectionShell>
    </main>
  )
}
