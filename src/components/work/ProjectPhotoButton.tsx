import type { CSSProperties } from 'react'
import type { ProjectPhoto } from '../../data/work/featuredProjects'
import { WorkPicture } from './WorkPicture'

type Props = {
  photo: ProjectPhoto
  onOpen: () => void
  sizes: string
  className?: string
  style?: CSSProperties
  position?: string
}

/** A photograph that opens the full-screen viewer. */
export function ProjectPhotoButton({
  photo,
  onOpen,
  sizes,
  className = '',
  style,
  position,
}: Props) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block overflow-hidden bg-black/10 text-left focus-visible:outline-current ${className}`}
      style={style}
    >
      <WorkPicture
        image={photo.image}
        sizes={sizes}
        className="img-cover absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        style={position ? { objectPosition: position } : undefined}
      />
      <span className="sr-only">. Opens in gallery</span>
    </button>
  )
}
