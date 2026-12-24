import type { CSSProperties } from 'react'
import { workImageSrc, workImageSrcSet, type WorkImage } from '../../data/work'

type Props = {
  image: WorkImage
  /** `sizes` attribute describing the rendered width. */
  sizes: string
  /** Above-the-fold LCP image: eager + high fetch priority. */
  priority?: boolean
  className?: string
  style?: CSSProperties
}

/** Responsive WebP portfolio image with intrinsic dimensions (no layout shift). */
export function WorkPicture({ image, sizes, priority = false, className = '', style }: Props) {
  return (
    <img
      src={workImageSrc(image)}
      srcSet={workImageSrcSet(image)}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      style={style}
    />
  )
}
