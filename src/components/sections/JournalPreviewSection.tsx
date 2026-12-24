import { ArticleCard } from '../blog/ArticleCard'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { BLOG_PATH, getArticle, type Article } from '../../data/blog'
import { homeJournalSlugs } from '../../data/home'
import { useReveal } from '../../hooks/useReveal'

const journalArticles = homeJournalSlugs
  .map((slug) => getArticle(slug))
  .filter((a): a is Article => Boolean(a))

/** Compact Journal preview: three genuine articles, reusing the blog card. */
export function JournalPreviewSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'content' })
  if (!journalArticles.length) return null

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="section-elevated py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
      <div ref={ref}>
        <div className="flex flex-col gap-s4 border-b border-line pb-s5 md:flex-row md:items-end md:justify-between">
          <div>
            <FolioLabel mark data-reveal-item>
              The Twelve Trees Journal
            </FolioLabel>
            <h2
              id="journal-heading"
              data-reveal-item
              className="mt-s4 max-w-[22ch] font-display text-display-m font-medium leading-[1.15] tracking-[-0.015em] text-ink lg:text-display-l"
            >
              Interior design ideas and advice for your home.
            </h2>
          </div>
          <div data-reveal-item className="shrink-0">
            <TextLink href={BLOG_PATH}>Read the Journal</TextLink>
          </div>
        </div>

        <div className="mt-s6 grid gap-s7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-s6">
          {journalArticles.map((article, index) => (
            // Third card only where the three-column grid can hold it.
            <div key={article.slug} data-reveal-item className={index === 2 ? 'hidden lg:block' : undefined}>
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
      </SectionShell>
    </section>
  )
}
