import { Link, useParams } from 'react-router'
import { TextLink } from '../components/common/TextLink'
import { FolioLabel } from '../components/common/FolioLabel'
import { SectionShell } from '../components/layout/SectionShell'
import { ArticleBody } from '../components/blog/ArticleBody'
import { ArticleToc } from '../components/blog/ArticleToc'
import { BlogPicture } from '../components/blog/BlogPicture'
import { Breadcrumbs } from '../components/blog/Breadcrumbs'
import { RelatedArticles } from '../components/blog/RelatedArticles'
import {
  BLOG_PATH,
  articleSections,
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

/** Closing invitation, shown once the reader has finished the article. */
function ProjectCta() {
  return (
    <section
      aria-labelledby="article-cta-heading"
      className="section-accent-wash grid gap-s6 px-s5 py-s7 md:px-s7 lg:grid-cols-12 lg:items-center lg:gap-s8 lg:px-s8"
    >
      <div className="lg:col-span-7">
        <FolioLabel mark>Twelve Trees Elements</FolioLabel>
        <h2
          id="article-cta-heading"
          className="mt-s4 font-display text-display-m leading-[1.15] font-medium tracking-[-0.01em] text-ink"
        >
          Planning a home in Mumbai or Navi Mumbai?
        </h2>
        <p className="mt-s3 max-w-[52ch] font-sans text-body leading-relaxed text-ink-muted">
          We design and deliver residential and commercial interiors, from first concept to
          final handover.
        </p>
      </div>
      <div className="flex flex-col items-start gap-s2 lg:col-span-5 lg:items-end">
        <Link
          to="/#contact"
          className="inline-flex min-h-11 items-center gap-s2 bg-ink px-s5 font-sans text-body-sm font-medium text-bg transition-opacity duration-150 hover:opacity-90"
        >
          Start a conversation <span aria-hidden="true">→</span>
        </Link>
        <div className="flex flex-wrap gap-x-s5">
          <TextLink href="/about#services">Explore our services</TextLink>
          <TextLink href="/work">See selected work</TextLink>
        </div>
      </div>
    </section>
  )
}

export function BlogArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)

  if (!article) return <ArticleNotFound />

  const related = getRelatedArticles(article)
  const updated = wasUpdated(article)
  const sections = articleSections(article)

  return (
    <main id="main">
      <article aria-labelledby="article-title">
        <header>
          <SectionShell as="div" width="wide" className="pt-s5 md:pt-s6">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Blog', to: BLOG_PATH },
                { label: article.title },
              ]}
            />

            <div className="mt-s5 grid gap-s6 lg:mt-s6 lg:grid-cols-12 lg:items-center lg:gap-s8">
              <div className="lg:col-span-6">
                <FolioLabel mark className="text-accent">
                  {article.category}
                </FolioLabel>
                <h1
                  id="article-title"
                  className="mt-s4 font-display text-[1.75rem] leading-[1.12] font-medium tracking-[-0.02em] text-balance text-ink sm:text-display-m lg:text-[2.75rem] lg:leading-[1.08]"
                >
                  {article.title}
                </h1>
                <p className="mt-s4 max-w-[56ch] font-sans text-body leading-relaxed text-ink-muted">
                  {article.excerpt}
                </p>
                <dl className="mt-s5 flex flex-wrap gap-x-s6 gap-y-s2 border-t border-line pt-s4 font-sans text-caption text-ink-subtle">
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

              <figure className="aspect-[3/2] overflow-hidden bg-line/40 lg:col-span-6 lg:aspect-[4/3]">
                <BlogPicture
                  image={article.coverImage}
                  sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 100vw"
                  priority
                  className="img-cover"
                />
              </figure>
            </div>
          </SectionShell>
        </header>

        <SectionShell as="div" width="wide" className="mt-s8 lg:mt-s9">
          <div className="grid gap-s8 lg:grid-cols-12 lg:gap-s8">
            <div className="min-w-0 lg:col-span-8 lg:max-w-[46rem] xl:col-span-7 xl:col-start-2">
              <ArticleBody intro={article.intro} blocks={article.content} />

              <footer className="mt-s7 border-t border-line pt-s4">
                <Link
                  to={BLOG_PATH}
                  className="inline-flex min-h-11 items-center gap-s2 font-sans text-body-sm text-ink underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
                >
                  <span aria-hidden="true">←</span> Back to all articles
                </Link>
              </footer>
            </div>

            <aside
              aria-label="Article navigation"
              className="hidden lg:col-span-4 lg:col-start-9 lg:block xl:col-span-3 xl:col-start-10"
            >
              <div className="lg:sticky lg:top-28">
                <ArticleToc sections={sections} />
              </div>
            </aside>
          </div>
        </SectionShell>
      </article>

      <SectionShell as="div" width="wide" className="mt-s8 lg:mt-s9">
        <ProjectCta />
      </SectionShell>

      <SectionShell as="div" width="wide" className="mt-s8 pb-nav-safe md:pb-s9 lg:mt-s9">
        <RelatedArticles articles={related} />
      </SectionShell>
    </main>
  )
}
