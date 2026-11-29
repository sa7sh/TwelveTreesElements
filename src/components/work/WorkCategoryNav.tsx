import { Link } from 'react-router'
import { workCategories, workPath, type WorkCategorySlug } from '../../data/work'

/** Compact Residential | Commercial | Bespoke Furniture switcher (real links). */
export function WorkCategoryNav({ active }: { active?: WorkCategorySlug }) {
  return (
    <nav aria-label="Work categories">
      <ul className="flex list-none flex-wrap items-center gap-x-s5 gap-y-s1 p-0">
        {workCategories.map((c) => {
          const current = c.slug === active
          return (
            <li key={c.slug}>
              <Link
                to={workPath(c)}
                aria-current={current ? 'page' : undefined}
                className="relative inline-flex min-h-11 items-center font-sans text-body-sm text-ink-muted transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
              >
                {c.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
