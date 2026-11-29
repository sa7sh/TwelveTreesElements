import { lazy, Suspense, useCallback, useState } from 'react'
import { type WorkCategory, type WorkImage } from '../../data/work'
import { WorkPicture } from './WorkPicture'

// The viewer is only needed after interaction: keep it out of the initial bundle.
const GalleryLightbox = lazy(() =>
  import('./GalleryLightbox').then((m) => ({ default: m.GalleryLightbox })),
)

type Props = {
  category: WorkCategory
  headingId: string
}

/**
 * Curated preview (one featured + supporting images) and a View gallery action.
 * Every tile opens the full viewer at that image.
 */
export function PortfolioGallery({ category, headingId }: Props) {
  const { images, preview } = category
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const indexOf = (image: WorkImage) => Math.max(0, images.indexOf(image))

  const [featured, ...supporting] = preview

  const tile =
    'group relative block w-full overflow-hidden bg-line/40 text-left focus-visible:outline-offset-4'
  const zoom =
    'img-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none'

  return (
    <div>
      {featured ? (
        <div className="grid gap-s3 md:grid-cols-12 md:gap-s4">
          <button
            type="button"
            className={`${tile} aspect-[4/3] md:col-span-8 md:aspect-auto md:h-full md:min-h-[28rem]`}
            onClick={() => setOpen(indexOf(featured))}
          >
            <WorkPicture
              image={featured}
              sizes="(min-width: 1440px) 900px, (min-width: 768px) 66vw, 100vw"
              className={zoom}
            />
            <TileLabel image={featured} />
          </button>
          <div className="grid grid-cols-2 gap-s3 md:col-span-4 md:grid-cols-1 md:gap-s4">
            {supporting.map((img, i) => {
              const last = i === supporting.length - 1
              return (
                <button
                  key={img.slug}
                  type="button"
                  className={`${tile} aspect-[4/5] md:aspect-[4/3]`}
                  onClick={() => setOpen(indexOf(img))}
                >
                  <WorkPicture
                    image={img}
                    sizes="(min-width: 1440px) 440px, (min-width: 768px) 33vw, 50vw"
                    className={zoom}
                  />
                  {last && images.length > preview.length ? (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-s4 pt-s7 pb-s3 font-sans text-caption font-medium tracking-[0.08em] text-white uppercase">
                      {images.length} images
                    </span>
                  ) : (
                    <TileLabel image={img} />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="mt-s6 flex flex-col gap-s5 border-t border-line pt-s5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-body-sm text-ink-muted">
          Showing {preview.length} of {images.length} images
        </p>
        <button
          type="button"
          onClick={() => setOpen(featured ? indexOf(featured) : 0)}
          className="inline-flex min-h-12 items-center justify-center gap-s3 self-start bg-ink px-s6 font-sans text-body-sm font-medium text-bg transition-opacity duration-150 hover:opacity-90 sm:self-auto"
          aria-describedby={headingId}
        >
          View full gallery
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>

      {open !== null ? (
        <Suspense fallback={null}>
          <GalleryLightbox
            images={images}
            index={open}
            label={category.title}
            onIndexChange={setOpen}
            onClose={close}
          />
        </Suspense>
      ) : null}
    </div>
  )
}

function TileLabel({ image }: { image: WorkImage }) {
  return (
    <span className="sr-only">
      {image.project ? `, ${image.project}` : ''}. Opens in gallery
    </span>
  )
}
