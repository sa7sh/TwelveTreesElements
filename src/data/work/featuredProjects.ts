import { projectStories, type ProjectStory } from './projectStories'
import type { WorkCategory, WorkImage } from './types'

export type ProjectPhoto = { image: WorkImage; room: string }

export type FeaturedProject = {
  story: ProjectStory
  /** Viewing order; also the order used by the full-screen viewer. */
  photos: readonly ProjectPhoto[]
  cover: WorkImage
}

/**
 * Joins each story to the photographs of its own project folder. Photographs
 * added to a folder later, without a room label yet, follow at the end.
 */
export function featuredProjects(category: WorkCategory): readonly FeaturedProject[] {
  return (projectStories[category.slug] ?? []).flatMap((story): FeaturedProject[] => {
    const images =
      category.showcase?.projects.find((p) => p.id === story.id)?.images ??
      category.images.filter((image) => image.slug.replace(/-\d+$/, '') === story.id)
    if (!images.length) return []
    const bySlug = new Map(images.map((image) => [image.slug, image]))
    const labelled = story.rooms.flatMap(([slug, room]): ProjectPhoto[] => {
      const image = bySlug.get(slug)
      return image ? [{ image, room }] : []
    })
    const known = new Set(labelled.map((p) => p.image.slug))
    const added = images
      .filter((image) => !known.has(image.slug))
      .map((image) => ({ image, room: '' }))
    return [
      {
        story,
        photos: [...labelled, ...added],
        cover: bySlug.get(story.cover.slug) ?? images[0],
      },
    ]
  })
}
