import type { BlogCategory } from '../../data/blog'

export type CategoryFilter = BlogCategory | 'All'

type Props = {
  categories: readonly BlogCategory[]
  active: CategoryFilter
  /** Article count per option, shown beside each label. */
  counts: Partial<Record<CategoryFilter, number>>
  onCategoryChange: (category: CategoryFilter) => void
  query: string
  onQueryChange: (query: string) => void
}

/**
 * Category chips + search. State lives in the page (not the URL) so filter
 * and search permutations never create crawlable duplicate URLs.
 */
export function ArticleFilters({
  categories,
  active,
  counts,
  onCategoryChange,
  query,
  onQueryChange,
}: Props) {
  const options: CategoryFilter[] = ['All', ...categories]

  return (
    <div className="flex flex-col gap-s5 border-b border-line pb-s5 md:flex-row md:items-center md:justify-between">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-s2">
        {options.map((option) => {
          const selected = option === active
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(option)}
              className={`group inline-flex min-h-11 items-center gap-s2 rounded-sm border px-s4 font-sans text-body-sm transition-[background-color,border-color,color] duration-200 ease-out ${
                selected
                  ? 'border-ink bg-ink text-bg'
                  : 'border-line bg-bg-elevated/60 text-ink-muted hover:border-line-strong hover:bg-bg-elevated hover:text-ink'
              }`}
            >
              {option}
              <span
                aria-hidden="true"
                className={`font-sans text-caption tabular-nums transition-colors duration-200 ${
                  selected ? 'text-bg/60' : 'text-ink-subtle group-hover:text-ink-muted'
                }`}
              >
                {counts[option] ?? 0}
              </span>
            </button>
          )
        })}
      </div>
      <div className="relative md:w-72">
        <label htmlFor="blog-search" className="sr-only">
          Search articles
        </label>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-ink-subtle"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8.5" cy="8.5" r="5.75" />
          <path d="m13 13 4 4" strokeLinecap="round" />
        </svg>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search articles"
          autoComplete="off"
          enterKeyHint="search"
          className="min-h-11 w-full border-0 border-b border-line-strong bg-transparent pr-s2 pl-s6 font-sans text-body-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        />
      </div>
    </div>
  )
}
