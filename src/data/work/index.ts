import manifest from './manifest.generated.json'
import { workCategoryContent } from './categories'
import type { WorkCategory, WorkCategoryContent, WorkCategorySlug, WorkImage } from './types'

export type { WorkCategory, WorkCategorySlug, WorkImage } from './types'

export const WORK_PATH = '/work'
export const WORK_IMAGE_BASE = '/images/work'

type ManifestEntry = {
  slug: string
  project: string | null
  widths: number[]
  width: number
  height: number
}

const generated = manifest as Record<WorkCategorySlug, ManifestEntry[]>

function toImage(content: WorkCategoryContent, entry: ManifestEntry): WorkImage {
  const project = entry.project
    ? (content.projects?.[entry.project] ?? undefined)
    : undefined
  return {
    slug: entry.slug,
    category: content.slug,
    widths: entry.widths,
    width: entry.width,
    height: entry.height,
    alt: content.alts[entry.slug] ?? `${content.title} interior by Twelve Trees Elements`,
    project: project ?? undefined,
  }
}

function build(content: WorkCategoryContent): WorkCategory {
  // Image count and order come from the generated manifest (the folder contents).
  const images = (generated[content.slug] ?? []).map((e) => toImage(content, e))
  const bySlug = new Map(images.map((img) => [img.slug, img]))
  const hero = bySlug.get(content.heroImage) ?? images[0]
  const preview = content.previewImages
    .map((s) => bySlug.get(s))
    .filter((img): img is WorkImage => Boolean(img))
  // Fall back to the first images if configured slugs are missing.
  const previewFilled = preview.length
    ? preview
    : images.filter((img) => img !== hero).slice(0, 3)
  return {
    ...content,
    images,
    hero,
    preview: previewFilled,
  }
}

export const workCategories: readonly WorkCategory[] = workCategoryContent.map(build)

export function workPath(category: Pick<WorkCategory, 'slug'> | WorkCategorySlug) {
  return `${WORK_PATH}/${typeof category === 'string' ? category : category.slug}`
}

export function getWorkCategory(slug: string) {
  return workCategories.find((c) => c.slug === slug)
}

export function workImageSrc(image: WorkImage, width?: number) {
  const w = width ?? image.widths[image.widths.length - 1]
  return `${WORK_IMAGE_BASE}/${image.category}/${image.slug}-${w}.webp`
}

export function workImageSrcSet(image: WorkImage) {
  return image.widths.map((w) => `${workImageSrc(image, w)} ${w}w`).join(', ')
}

/** Smallest variant at least `min` px wide (thumbnails, related cards). */
export function workImageAt(image: WorkImage, min: number) {
  const w = image.widths.find((x) => x >= min) ?? image.widths[image.widths.length - 1]
  return workImageSrc(image, w)
}

export function workOgImagePath(category: Pick<WorkCategory, 'slug'>) {
  return `${WORK_IMAGE_BASE}/${category.slug}/og.jpg`
}
