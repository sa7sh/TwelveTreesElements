import manifest from './manifest.generated.json'
import { workCategoryContent } from './categories'
import type {
  WorkCategory,
  WorkCategoryContent,
  WorkCategorySlug,
  WorkImage,
  WorkProject,
} from './types'

export type { WorkCategory, WorkCategorySlug, WorkImage, WorkProject } from './types'

export const WORK_PATH = '/work'
export const WORK_IMAGE_BASE = '/images/work'

type ManifestEntry = {
  slug: string
  project: string | null
  source: string
  widths: number[]
  width: number
  height: number
  /** In the category's curated main gallery (absent = yes). */
  gallery?: boolean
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

/**
 * Natural filename order: standalone numbers ("(11)", "10.31.45") compare
 * numerically, so "(2)" sorts before "(11)". Digits touching letters, as in
 * hash-style names ("07ff2e74"), stay plain text, as does everything else
 * (code-point order, matching the export script's slug numbering).
 */
const NUMBER_TOKEN = /((?<![a-z\d])\d+(?![a-z\d]))/i

function naturalOrder(a: string, b: string) {
  const pa = a.split(NUMBER_TOKEN)
  const pb = b.split(NUMBER_TOKEN)
  for (let i = 0; i < Math.min(pa.length, pb.length); i++) {
    if (pa[i] === pb[i]) continue
    // split() with a capture group puts number tokens at odd indexes.
    if (i % 2 === 1) return Number(pa[i]) - Number(pb[i]) || (pa[i] < pb[i] ? -1 : 1)
    return pa[i] < pb[i] ? -1 : 1
  }
  return pa.length - pb.length
}

/** Every image of each named project folder, as its own gallery. */
function buildShowcase(
  content: WorkCategoryContent,
  entries: readonly ManifestEntry[],
): WorkCategory['showcase'] {
  if (!content.showcase || !content.projects) return undefined
  const { covers, ...copy } = content.showcase
  const projects = Object.entries(content.projects)
    .filter(([, display]) => display !== null)
    .map(([folder]): WorkProject | null => {
      const name = folder.replace(/\s+/g, ' ').trim()
      const images = entries
        .filter((e) => e.project === folder.trim())
        .sort((a, b) => naturalOrder(a.source, b.source))
        .map((e) => ({ ...toImage(content, e), project: name }))
      if (!images.length) return null
      return {
        id: images[0].slug.replace(/-\d+$/, ''),
        name,
        images,
        cover: images.find((img) => img.slug === covers?.[folder]) ?? images[0],
      }
    })
    .filter((p): p is WorkProject => p !== null)
  return projects.length ? { ...copy, projects } : undefined
}

function build(content: WorkCategoryContent): WorkCategory {
  // Image count and order come from the generated manifest (the folder contents).
  const entries = generated[content.slug] ?? []
  const images = entries.filter((e) => e.gallery !== false).map((e) => toImage(content, e))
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
    showcase: buildShowcase(content, entries),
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
  return `${image.base ?? `${WORK_IMAGE_BASE}/${image.category}`}/${image.slug}-${w}.webp`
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
