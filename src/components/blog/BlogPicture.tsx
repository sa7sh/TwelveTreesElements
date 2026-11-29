import { imageSrc, imageSrcSet } from '../../data/blog/images'
import type { BlogImage } from '../../data/blog'

type Props = {
  image: BlogImage
  /** `sizes` attribute describing the rendered width. */
  sizes: string
  /** Above-the-fold LCP image: eager + high fetch priority. */
  priority?: boolean
  className?: string
}

/** Responsive WebP image with intrinsic dimensions (no layout shift). */
export function BlogPicture({ image, sizes, priority = false, className = '' }: Props) {
  return (
    <img
      src={imageSrc(image)}
      srcSet={imageSrcSet(image)}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
    />
  )
}
