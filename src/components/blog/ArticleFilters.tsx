import type { BlogCategory } from '../../data/blog'

export type CategoryFilter = BlogCategory | 'All'

type Props = {
  categories: readonly BlogCategory[]
  active: CategoryFilter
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
  onCategoryChange,
  query,
  onQueryChange,
}: Props) {
  const options: CategoryFilter[] = ['All', ...categories]

  return (
    <div className="flex flex-col gap-s5 border-y border-line py-s4 md:flex-row md:items-center md:justify-between">
      <div role="group" aria-label="Filter by category" className="-mx-s1 flex flex-wrap gap-s2">
        {options.map((option) => {
          const selected = option === active
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(option)}
              className={`min-h-11 rounded-sm px-s4 font-sans text-body-sm transition-colors duration-150 ${
                selected
                  ? 'bg-ink text-bg'
                  : 'text-ink-muted hover:bg-accent-muted hover:text-ink'
              }`}
            >
              {option}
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
