import { useCallback, useEffect, useRef, type PointerEvent, type KeyboardEvent } from 'react'
import { workImageAt, workImageSrc, workImageSrcSet, type WorkImage } from '../../data/work'
import { getLenis } from '../../hooks/useSmoothScroll'

type Props = {
  images: readonly WorkImage[]
  index: number
  /** Category name used in the dialog's accessible label. */
  label: string
  onIndexChange: (index: number) => void
  onClose: () => void
}

const STAGE_SIZES = '(min-width: 1024px) 80vw, 100vw'
const SWIPE_MIN = 48

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function preload(image: WorkImage | undefined) {
  if (!image || typeof window === 'undefined') return
  const img = new Image()
  img.sizes = STAGE_SIZES
  img.srcset = workImageSrcSet(image)
  img.src = workImageSrc(image)
}

/**
 * Immersive gallery viewer built on the native <dialog> (focus containment,
 * Escape, inert background). Mounted only while open.
 */
export function GalleryLightbox({ images, index, label, onIndexChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const thumbsRef = useRef<HTMLOListElement>(null)
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null)
  const total = images.length
  const image = images[index]

  const go = useCallback(
    (delta: number) => onIndexChange((index + delta + total) % total),
    [index, total, onIndexChange],
  )

  // Open modally, lock page scroll, restore focus to the trigger on close.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const returnFocus = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    const scrollbar = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    // Keep content from shifting when the scrollbar disappears.
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`
    getLenis()?.stop()
    if (!dialog.open) dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
      html.style.overflow = prevOverflow
      html.style.paddingRight = ''
      getLenis()?.start()
      returnFocus?.focus({ preventScroll: true })
    }
  }, [])

  // Warm the cache for the neighbours only.
  useEffect(() => {
    preload(images[(index + 1) % total])
    preload(images[(index - 1 + total) % total])
  }, [images, index, total])

  // Keep the active thumbnail in view.
  useEffect(() => {
    const active = thumbsRef.current?.querySelector<HTMLElement>('[aria-current="true"]')
    active?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [index])

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      onIndexChange(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      onIndexChange(total - 1)
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse') return
    swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current
    swipe.current = null
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1)
  }

  const navButton =
    'flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/85 backdrop-blur-sm transition-colors duration-150 hover:border-white/60 hover:text-white focus-visible:outline-white'

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${label} gallery`}
      className="gallery-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#141311] p-0 text-white backdrop:bg-[#141311]/95"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={onKeyDown}
    >
      <div className="flex h-full flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-s4 px-s4 pt-s3 pb-s2 md:px-s6 md:pt-s4 short:py-0">
          <p className="font-sans text-caption tracking-[0.08em] text-white/70 tabular-nums">
            <span className="text-white">{pad(index + 1)}</span>
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {pad(total)}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-s2 px-s2 font-sans text-body-sm text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-white"
          >
            Close
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        {/* Stage: clicking the empty area around the image closes the viewer. */}
        <div
          className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-s4 md:px-s10 short:px-s9"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipe.current = null)}
        >
          <figure className="pointer-events-none m-0 flex h-full max-h-full w-full flex-col items-center justify-center">
            <img
              key={image.slug}
              src={workImageSrc(image)}
              srcSet={workImageSrcSet(image)}
              sizes={STAGE_SIZES}
              width={image.width}
              height={image.height}
              alt={image.alt}
              decoding="async"
              className="gallery-image pointer-events-auto block h-auto max-h-[calc(100%-2.25rem)] w-auto max-w-full min-h-0 object-contain select-none"
              draggable={false}
            />
            {image.project ? (
              <figcaption className="mt-s3 shrink-0 font-sans text-caption tracking-[0.06em] text-white/60">
                {image.project}
              </figcaption>
            ) : null}
          </figure>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className={`${navButton} absolute top-1/2 left-s3 hidden -translate-y-1/2 md:flex short:flex lg:left-s6`}
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className={`${navButton} absolute top-1/2 right-s3 hidden -translate-y-1/2 md:flex short:flex lg:right-s6`}
              >
                <Chevron dir="right" />
              </button>
            </>
          ) : null}
        </div>

        {/* Bottom: mobile controls + thumbnails */}
        <div className="shrink-0 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
          {total > 1 ? (
            <div className="flex items-center justify-center gap-s6 pt-s3 md:hidden short:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={navButton}>
                <Chevron dir="left" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className={navButton}>
                <Chevron dir="right" />
              </button>
            </div>
          ) : null}
          <ol
            ref={thumbsRef}
            aria-label="All images"
            className="mx-auto mt-s3 flex max-w-full list-none gap-s2 overflow-x-auto px-s4 pb-s1 [scrollbar-width:none] md:px-s6 short:hidden"
          >
            {images.map((thumb, i) => (
              <li key={thumb.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onIndexChange(i)}
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={`Show image ${i + 1} of ${total}`}
                  className="block h-12 w-16 overflow-hidden opacity-45 transition-opacity duration-150 hover:opacity-90 aria-[current=true]:opacity-100 aria-[current=true]:outline aria-[current=true]:outline-1 aria-[current=true]:outline-offset-2 aria-[current=true]:outline-white/80 focus-visible:opacity-100 md:h-14 md:w-20"
                >
                  <img
                    src={workImageAt(thumb, 160)}
                    alt=""
                    width={thumb.width}
                    height={thumb.height}
                    loading="lazy"
                    decoding="async"
                    className="img-cover"
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`Image ${index + 1} of ${total}${image.project ? `, ${image.project}` : ''}: ${image.alt}`}
      </p>
    </dialog>
  )
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d={dir === 'left' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'} />
    </svg>
  )
}
