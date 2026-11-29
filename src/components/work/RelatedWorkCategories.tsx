import { Link } from 'react-router'
import { getWorkCategory, workPath, type WorkCategory } from '../../data/work'
import { WorkPicture } from './WorkPicture'

/** Two visual links to the other Work categories, using their own hero images. */
export function RelatedWorkCategories({ category }: { category: WorkCategory }) {
  const related = category.related
    .map((slug) => getWorkCategory(slug))
    .filter((c): c is WorkCategory => Boolean(c))

  return (
    <div className="grid gap-s7 md:grid-cols-2 md:gap-s6">
      {related.map((c) => (
        <article key={c.slug} className="group relative">
          <div className="aspect-[3/2] overflow-hidden bg-line/40">
            <WorkPicture
              image={c.hero}
              sizes="(min-width: 1440px) 680px, (min-width: 768px) 50vw, 100vw"
              className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          </div>
          <div className="flex items-start justify-between gap-s4 pt-s5">
            <div>
              <h3 className="font-display text-display-m font-medium text-ink">
                <Link
                  to={workPath(c)}
                  className="transition-colors duration-150 after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                >
                  {c.linkLabel}
                </Link>
              </h3>
              <p className="mt-s2 max-w-[44ch] font-sans text-body-sm leading-relaxed text-ink-muted">
                {c.teaser}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="mt-s2 font-sans text-title text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
            >
              →
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}
