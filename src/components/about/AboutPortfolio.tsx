import { useState } from 'react'
import { aboutPortfolio } from '../../data/about'
import { workImageSrc, workImageSrcSet } from '../../data/work'
import { GalleryLightbox } from '../work/GalleryLightbox'
import { copy, headingMedium } from './styles'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
] as const

export function AboutPortfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all')
  const [open, setOpen] = useState<number | null>(null)
  const images = aboutPortfolio.images.filter((i) => filter === 'all' || i.category === filter)

  return (
    <section id="project" aria-labelledby="about-portfolio" className="pt-10 pb-[0.9375rem] md:pt-20 lg:pt-[6.25rem]">
      <div className="relative px-5 text-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-[0.3125rem] hidden overflow-hidden font-[Lato,sans-serif] text-[6.25rem] leading-[1.2] font-bold tracking-[0.0625rem] text-white uppercase select-none [text-shadow:0_0_1px_rgb(0_0_0/0.3)] md:block"
        >
          Portfolio
        </span>
        <h2 id="about-portfolio" className={`relative ${headingMedium}`}>
          {aboutPortfolio.heading}
        </h2>
        <p className={`relative mx-auto mt-5 max-w-[19.6rem] md:mt-10 md:max-w-[32.4rem] ${copy}`}>
          {aboutPortfolio.text}
        </p>
      </div>
      <div role="group" aria-label="Filter projects" className="mt-[3.125rem] flex justify-center md:gap-5">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className="min-h-11 px-4 max-[22.5rem]:px-2.5 font-[Heebo,sans-serif] text-[0.875rem] leading-none tracking-[0.075rem] text-[#181818] uppercase transition-colors duration-300 aria-pressed:bg-[#181818] aria-pressed:text-white md:px-5"
          >
            {label}
          </button>
        ))}
      </div>
      <ul className="mt-[2.125rem] grid list-none grid-cols-2 gap-3 px-5 md:grid-cols-3 md:gap-[1.875rem] md:px-[0.9375rem]">
        {images.map((image, i) => (
          <li key={image.slug}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[0.625rem] md:aspect-auto md:h-[21.875rem] lg:h-[25rem]"
            >
              <img
                src={workImageSrc(image)}
                srcSet={workImageSrcSet(image)}
                sizes="(min-width: 768px) 45vw, 60vw"
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="img-cover absolute inset-0"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex translate-y-full items-center justify-center bg-[#181818]/60 font-[Lato,sans-serif] text-[1.25rem] font-bold text-white transition-transform duration-400 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              >
                {image.category === 'commercial' ? 'Commercial' : 'Residential'}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null ? (
        <GalleryLightbox
          images={images}
          index={open}
          label={aboutPortfolio.heading}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </section>
  )
}
