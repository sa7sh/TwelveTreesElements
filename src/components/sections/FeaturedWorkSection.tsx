import { Link } from 'react-router'
import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { featuredWork, type HomeProjectTile } from '../../data/home'
import { workCategories, workImageSrc, workImageSrcSet, workPath } from '../../data/work'
import { useReveal } from '../../hooks/useReveal'

type TileProps = {
  tile: HomeProjectTile
  /** Aspect ratio + sizing classes for the image plate. */
  plateClassName: string
  sizes: string
  imgClassName?: string
  className?: string
}

/** One portfolio photograph with its project name; links to the category page. */
function ProjectTile({ tile, plateClassName, sizes, imgClassName = '', className = '' }: TileProps) {
  return (
    <article data-reveal-item className={`group ${className}`.trim()}>
      <Link to={tile.href} className="block focus-visible:outline-offset-4">
        <ScrubRevealImage
          src={workImageSrc(tile.image)}
          srcSet={workImageSrcSet(tile.image)}
          sizes={sizes}
          alt={tile.image.alt}
          width={tile.image.width}
          height={tile.image.height}
          plateClassName={plateClassName}
          imgClassName={imgClassName}
          parallax={false}
        />
        <div className="mt-s3 flex flex-col gap-s1 border-b border-line pb-s3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-s4">
          <h3 className="font-display text-title font-medium leading-snug text-ink transition-colors duration-150 group-hover:text-accent">
            {tile.name}
          </h3>
          <span className="shrink-0 font-sans text-caption tracking-[0.08em] text-ink-subtle uppercase">
            {tile.category}
          </span>
        </div>
      </Link>
    </article>
  )
}

export function FeaturedWorkSection() {
  const introRef = useReveal<HTMLDivElement>({ preset: 'editorial' })
  const residentialRef = useReveal<HTMLDivElement>({ preset: 'gallery' })
  const commercialRef = useReveal<HTMLDivElement>({ preset: 'gallery' })
  const [amber, refined, timeless, elemental] = featuredWork.residential
  const [pouring, salon] = featuredWork.commercial
  const feature = featuredWork.commercialFeature

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-s8 lg:py-s9"
    >
      <SectionShell width="wide" as="div">
        <div ref={introRef} className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s8">
          <div className="lg:col-span-7">
            <FolioLabel mark data-reveal-item>
              Selected work
            </FolioLabel>
            <h2
              id="work-heading"
              data-reveal-item
              className="mt-s4 max-w-[18ch] font-display text-display-l font-medium leading-[1.12] tracking-[-0.015em] text-ink"
            >
              Residential and commercial interiors from our portfolio.
            </h2>
          </div>
          <div className="mt-s5 lg:col-span-5 lg:mt-0">
            <p
              data-reveal-item
              className="max-w-[46ch] font-sans text-body leading-relaxed text-ink-muted"
            >
              Living rooms, kitchens and bedrooms from four homes, with a rooftop restaurant, a
              resto-bar and a salon.
            </p>
            <div data-reveal-item className="mt-s3">
              <TextLink href="/work">View all work</TextLink>
            </div>
          </div>
        </div>

        {/* Residential: mixed landscape / portrait rhythm */}
        <div
          ref={residentialRef}
          className="mt-s7 grid grid-cols-2 gap-x-s4 gap-y-s6 lg:mt-s8 lg:grid-cols-12 lg:gap-x-s7 lg:gap-y-s8"
        >
          <ProjectTile
            tile={amber}
            className="col-span-2 lg:col-span-7"
            plateClassName="aspect-[3/2] w-full"
            sizes="(min-width: 1440px) 780px, (min-width: 1024px) 56vw, 100vw"
            imgClassName="object-[center_50%]"
          />
          <ProjectTile
            tile={refined}
            className="col-span-1 lg:col-span-4 lg:col-start-9 lg:mt-s7"
            plateClassName="aspect-[4/5] w-full"
            sizes="(min-width: 1440px) 440px, (min-width: 1024px) 32vw, 50vw"
            imgClassName="object-[center_60%]"
          />
          <ProjectTile
            tile={timeless}
            className="col-span-1 lg:col-span-4 lg:col-start-1"
            plateClassName="aspect-[4/5] w-full"
            sizes="(min-width: 1440px) 440px, (min-width: 1024px) 32vw, 50vw"
            imgClassName="object-[center_60%]"
          />
          <ProjectTile
            tile={elemental}
            className="col-span-2 lg:col-span-7 lg:col-start-6 lg:self-end"
            plateClassName="aspect-[3/2] w-full"
            sizes="(min-width: 1440px) 780px, (min-width: 1024px) 56vw, 100vw"
            imgClassName="object-[center_45%]"
          />
        </div>
      </SectionShell>

      {/* Commercial: near full-bleed feature, then a supporting pair */}
      <div ref={commercialRef} className="mt-s8 lg:mt-s9">
        <div className="mx-auto w-full max-w-[100rem] px-s5 md:px-s7 lg:px-s8">
          <ProjectTile
            tile={feature}
            plateClassName="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
            sizes="(min-width: 1600px) 1536px, 100vw"
            imgClassName="object-[center_55%]"
          />
        </div>
        <SectionShell width="wide" as="div">
          <div className="mt-s6 grid gap-s6 md:grid-cols-12 lg:mt-s8 lg:gap-s7">
            <ProjectTile
              tile={pouring}
              className="md:col-span-7"
              plateClassName="aspect-[16/10] w-full"
              sizes="(min-width: 1440px) 780px, (min-width: 768px) 56vw, 100vw"
            />
            <ProjectTile
              tile={salon}
              className="md:col-span-5"
              plateClassName="aspect-[16/10] w-full md:aspect-[4/3]"
              sizes="(min-width: 1440px) 560px, (min-width: 768px) 40vw, 100vw"
              imgClassName="object-[center_40%]"
            />
          </div>

          <nav
            aria-label="Portfolio categories"
            className="mt-s7 flex flex-wrap items-center gap-x-s6 gap-y-s2 border-t border-line pt-s4 lg:mt-s8"
          >
            <span className="font-sans text-caption tracking-[0.08em] text-ink-subtle uppercase">
              Explore the portfolio
            </span>
            {workCategories.map((category) => (
              <TextLink key={category.slug} href={workPath(category)}>
                {category.linkLabel}
              </TextLink>
            ))}
          </nav>
        </SectionShell>
      </div>
    </section>
  )
}
