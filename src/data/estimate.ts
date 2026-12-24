import { whatsappLine as line, whatsappMessageHref } from '../lib/whatsapp'

export const ESTIMATE_PATH = '/estimate'

/**
 * Keeps /estimate out of Google (noindex, not in the sitemap) while the prices below are
 * placeholders. Set to true once the studio has confirmed every rate, factor and share.
 */
export const ESTIMATE_PRICES_CONFIRMED: boolean = false

export const estimatePage = {
  eyebrow: 'Estimate calculator',
  heading: 'What might interior design cost in Navi Mumbai?',
  intro:
    "Six quick questions about your 2 BHK, 3 BHK, villa or workplace. You'll get an indicative range, no email required to see it.",
} as const

type Option = { id: string; label: string; note?: string }

type SpaceOption = Option & {
  /** Carpet area filled in for the visitor, in sq ft. */
  typicalArea?: number
  /** Cost against a flat of the same size. */
  factor: number
}

/*
 * PRICING. PLACEHOLDER FIGURES: the studio must confirm every rate, factor and
 * share below before this page goes live.
 *
 * range = area x finish rate x space factor x service factor x share of rooms chosen
 */

export const spaces: readonly SpaceOption[] = [
  { id: '1bhk', label: '1 BHK', note: 'Compact home', typicalArea: 450, factor: 1 },
  { id: '2bhk', label: '2 BHK', note: 'Most common', typicalArea: 750, factor: 1 },
  { id: '3bhk', label: '3 BHK', note: 'Family home', typicalArea: 1100, factor: 1 },
  { id: '4bhk', label: '4 BHK / Duplex', note: 'Large home', typicalArea: 1600, factor: 1 },
  { id: 'villa', label: 'Villa / Bungalow', note: 'Independent home', factor: 1.15 },
  { id: 'office', label: 'Office', note: 'Workplace', factor: 1 },
  { id: 'retail', label: 'Retail / Hospitality', note: 'Commercial', factor: 1.2 },
]

/** Shares of the whole cost; they add up to 1. */
export const rooms: readonly (Option & { share: number })[] = [
  { id: 'living', label: 'Living room', share: 0.25 },
  { id: 'kitchen', label: 'Kitchen', share: 0.25 },
  { id: 'bedrooms', label: 'Bedrooms', share: 0.3 },
  { id: 'bathrooms', label: 'Bathrooms', share: 0.1 },
  { id: 'dining', label: 'Dining', share: 0.05 },
  { id: 'balcony', label: 'Balcony / Outdoor', share: 0.05 },
]

export const services: readonly (Option & { factor: number })[] = [
  { id: 'turnkey', label: 'Turnkey', note: 'Full design & execution', factor: 1 },
  { id: 'partial', label: 'Partial project', note: 'Selected rooms only', factor: 1 },
  { id: 'furniture', label: 'Furniture only', note: 'Custom pieces', factor: 0.45 },
  { id: 'consultancy', label: 'Consultancy', note: 'Advice & drawings only', factor: 0.1 },
]

/** Rupees per sq ft of carpet area, low to high. */
export const finishes: readonly (Option & { rate: readonly [number, number] })[] = [
  { id: 'essential', label: 'Essential', note: 'Simple, durable finishes', rate: [1200, 1800] },
  { id: 'premium', label: 'Premium', note: 'Richer materials & detail', rate: [1800, 3000] },
  { id: 'luxury', label: 'Luxury', note: 'Bespoke throughout', rate: [3000, 5000] },
]

export const AREA_LIMITS = { min: 100, max: 50000 } as const

export type EstimateAnswers = {
  space: string
  area: string
  rooms: readonly string[]
  service: string
  finish: string
}

export type Estimate = { range: string; details: { label: string; value: string }[] }

function rupees(value: number) {
  const [amount, unit] = value >= 1e7 ? [value / 1e7, 'crore'] : [value / 1e5, 'lakh']
  const rounded = unit === 'lakh' && amount >= 10 ? Math.round(amount) : Number(amount.toFixed(unit === 'crore' ? 2 : 1))
  // Non-breaking space: an amount never splits across lines.
  return `₹${rounded}\u00a0${unit}`
}

/** Null until every question that needs an answer has one. */
export function getEstimate(answers: EstimateAnswers): Estimate | null {
  const space = spaces.find((o) => o.id === answers.space)
  const service = services.find((o) => o.id === answers.service)
  const finish = finishes.find((o) => o.id === answers.finish)
  const area = Number(answers.area)
  if (!space || !service || !finish || !area) return null

  // No room picked means the whole space.
  const chosen = rooms.filter((o) => answers.rooms.includes(o.id))
  const share = chosen.length ? chosen.reduce((sum, o) => sum + o.share, 0) : 1
  const [low, high] = finish.rate.map((rate) => area * rate * space.factor * service.factor * share)

  return {
    range: `${rupees(low)} – ${rupees(high)}`,
    details: [
      { label: 'Space', value: space.label },
      { label: 'Carpet area', value: `${area.toLocaleString('en-IN')} sq ft` },
      { label: 'Areas', value: chosen.length ? chosen.map((o) => o.label).join(', ') : 'Whole space' },
      { label: 'Involvement', value: service.label },
      { label: 'Finish', value: finish.label },
    ],
  }
}

export type EstimateContact = { name: string; phone: string; email: string }

/** WhatsApp chat with the studio, pre-filled with every answer. */
export function estimateWhatsappHref(estimate: Estimate, contact: EstimateContact) {
  return whatsappMessageHref([
    '*New estimate request*',
    '',
    '*Project details*',
    ...estimate.details.map((d) => line(d.label, d.value)),
    '',
    line('Indicative range', estimate.range),
    '',
    '*Contact details*',
    line('Name', contact.name),
    line('Phone', contact.phone),
    line('Email', contact.email),
  ])
}
