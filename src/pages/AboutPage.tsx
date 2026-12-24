import { AboutFounder } from '../components/about/AboutFounder'
import { AboutJournal } from '../components/about/AboutJournal'
import { AboutPortfolio } from '../components/about/AboutPortfolio'
import { AboutProcess } from '../components/about/AboutProcess'
import { AboutServices } from '../components/about/AboutServices'
import { SectionLink } from '../components/about/SectionLink'
import { aboutPage } from '../data/about'
import { workImageSrc, workImageSrcSet } from '../data/work'
import { useHashScroll } from '../hooks/useHashScroll'
import { useReveal } from '../hooks/useReveal'

/**
 * About page. Reproduces the sections of the studio's published website, so its
 * measurements, colours and typefaces (Lato, Heebo) are that site's, not this theme's.
 */
export function AboutPage() {
  useHashScroll()
  const cardRef = useReveal<HTMLDivElement>({ preset: 'gallery' })
  const { image, eyebrow, heading, points, cta } = aboutPage

  return (
    <main id="main" className="bg-white">
      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-[71.25rem] pt-[3.125rem] pb-[8.125rem] md:flex md:items-start md:pr-2.5 md:pl-5 md:pt-[4.375rem] lg:pt-[6.875rem] lg:pr-5 lg:pl-2.5 lg:pb-[11.25rem]"
      >
        <img
          src={workImageSrc(image)}
          srcSet={workImageSrcSet(image)}
          sizes="(min-width: 1140px) 549px, (min-width: 768px) 52vw, 100vw"
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          className="mx-2.5 block h-auto w-[calc(100%-1.25rem)] md:mx-0 md:w-[54%] md:shrink-0 lg:w-[49.46%]"
        />
        <div
          ref={cardRef}
          className="relative -mt-[1.875rem] bg-white px-5 py-10 shadow-[0_5px_30px_0_rgb(0_0_0/0.1)] md:mt-[1.875rem] md:-ml-[1.875rem] md:min-w-0 md:flex-1 md:p-10 lg:mt-[3.125rem] lg:p-[3.75rem]"
        >
          <p className="text-center font-[Lato,sans-serif] text-[1rem] leading-none font-bold tracking-[0.0875rem] text-[#bc9565] uppercase md:text-left md:text-[0.9375rem] lg:text-[1.125rem] lg:tracking-[0.125rem]">
            {eyebrow}
          </p>
          <h1
            id="about-heading"
            className="mt-5 text-center font-[Lato,sans-serif] text-[1.5rem] leading-[1.3] font-bold tracking-[0.0625rem] text-[#181818] uppercase md:text-left md:text-[1.4375rem] lg:text-[1.5625rem]"
          >
            {heading}
          </h1>
          <ul className="mx-2.5 mt-[2.125rem] list-disc pl-10 font-[Heebo,sans-serif] text-[0.875rem] leading-[1.625rem] font-light text-[#666] md:mx-0 lg:mt-9 lg:text-[1rem]">
            <li>
              {points.map((point) => (
                <p key={point.title}>
                  <strong className="font-normal">{point.title}</strong>
                  <br />
                  {point.text}
                </p>
              ))}
            </li>
          </ul>
          <div className="mt-[2.125rem] text-center md:text-left lg:mt-9">
            <SectionLink to="process">{cta}</SectionLink>
          </div>
        </div>
      </section>
      <AboutFounder />
      <AboutServices />
      <AboutPortfolio />
      <AboutProcess />
      <AboutJournal />
    </main>
  )
}
