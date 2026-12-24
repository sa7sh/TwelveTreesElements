import { useState, type CSSProperties, type MouseEvent } from 'react'
import type { FeaturedProject } from '../../data/work/featuredProjects'
import { goToProject } from '../../lib/goToProject'
import { WorkPicture } from './WorkPicture'

/**
 * A category's projects as one panel: a list of names beside a large photograph.
 * Pointing at or focusing a name shows that project and takes on its colour.
 * Mobile has no pointer, so every project shows its photograph in its own band.
 */
export function ProjectIndex({ projects }: { projects: readonly FeaturedProject[] }) {
  const [active, setActive] = useState(0)
  const current = projects[active].story

  function onClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    goToProject(id)
  }

  return (
    <ul
      className="relative list-none p-0 md:flex md:h-[clamp(28rem,66vh,42rem)] md:flex-col md:bg-(--panel) md:pl-[62%] md:text-(--panel-text) md:transition-colors md:duration-500"
      style={{ '--panel': current.ground, '--panel-text': current.text } as CSSProperties}
    >
      {projects.map(({ story, cover, photos }, i) => {
        const on = i === active
        return (
          <li
            key={story.id}
            onMouseEnter={() => setActive(i)}
            className="bg-(--ground) text-(--text) md:flex-1 md:border-t md:border-current/20 md:bg-transparent md:text-inherit md:first:border-t-0"
            style={{ '--ground': story.ground, '--text': story.text } as CSSProperties}
          >
            <a
              href={`#${story.id}`}
              onClick={(event) => onClick(event, story.id)}
              onFocus={() => setActive(i)}
              className="grid h-full grid-cols-2 items-center focus-visible:-outline-offset-4 focus-visible:outline-current md:block"
            >
              <span className="flex h-full flex-col justify-center p-s4 md:px-s5 lg:px-s7">
                <span
                  className={`text-balance font-display text-[1.625rem] max-[22.5rem]:text-[1.375rem] leading-[1.1] font-medium tracking-[-0.015em] transition-opacity duration-300 lg:text-[2.25rem] ${on ? '' : 'md:opacity-75'}`}
                >
                  {story.title}
                </span>
                <span className="mt-s2 font-sans text-body-sm md:hidden">{photos.length} photos</span>
                <span
                  className={`hidden transition-[grid-template-rows,opacity] duration-500 ease-out md:grid ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <span className="overflow-hidden">
                    <span className="block max-w-[34ch] pt-s2 font-sans text-body-sm leading-snug">
                      {story.line}
                    </span>
                  </span>
                </span>
              </span>
              <span
                className={`relative block aspect-square overflow-hidden md:absolute md:inset-y-0 md:left-0 md:aspect-auto md:w-[62%] md:transition-opacity md:duration-500 ${on ? '' : 'md:pointer-events-none md:opacity-0'}`}
              >
                <WorkPicture
                  image={{ ...cover, alt: '' }}
                  sizes="(min-width: 1440px) 820px, (min-width: 768px) 62vw, 75vw"
                  priority={i === 0}
                  className="img-cover absolute inset-0"
                  style={{ objectPosition: story.cover.position }}
                />
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
