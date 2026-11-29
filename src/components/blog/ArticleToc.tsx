import { useEffect, useState, type MouseEvent } from 'react'
import { scrollToHashId } from '../../lib/scrollToHash'

type Section = { id: string; title: string }

/** "In this article" list with the section currently in view highlighted. */
export function ArticleToc({ sections }: { sections: readonly Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const headings = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      // A band in the upper third of the viewport decides the current section.
      { rootMargin: '-15% 0px -65% 0px' },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [sections])

  function onClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!scrollToHashId(id)) return
    event.preventDefault()
    setActive(id)
  }

  if (sections.length < 2) return null

  return (
    <nav aria-labelledby="toc-heading">
      <h2
        id="toc-heading"
        className="font-sans text-caption font-medium tracking-[0.08em] text-ink-subtle uppercase"
      >
        In this article
      </h2>
      <ol className="mt-s4 border-l border-line p-0">
        {sections.map((section) => {
          const current = section.id === active
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={(event) => onClick(event, section.id)}
                aria-current={current ? 'location' : undefined}
                className={`-ml-px block border-l py-s2 pl-s4 font-sans text-body-sm leading-snug transition-colors duration-150 ${
                  current
                    ? 'border-accent text-ink'
                    : 'border-transparent text-ink-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {section.title}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
