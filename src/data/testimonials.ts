export type Testimonial = {
  quote: string
  /** As the client agreed to be named, e.g. `Priya S.` */
  name: string
  /** Project and area, e.g. `3 BHK, Vashi` */
  project: string
}

/** Real client words, in their own wording and with their permission. Add them here. */
const published: readonly Testimonial[] = []

/**
 * INVENTED drafts, not real clients. They only show the design while developing,
 * until the first real one is added, and never reach the published site. Do not
 * move them into `published`.
 */
const samples: readonly Testimonial[] = [
  {
    quote: 'They listened first and designed later. Our home feels calm, practical and completely like us.',
    name: 'Priya Sharma',
    project: '3 BHK, Vashi',
  },
  {
    quote: 'From the first drawing to handover, one team looked after everything. We always knew what was happening on site.',
    name: 'Rohan Mehta',
    project: 'Turnkey home, Kharghar',
  },
  {
    quote: 'The dining table and wardrobes were made for our rooms, and it shows. Every corner is finally useful.',
    name: 'Sneha Kulkarni',
    project: 'Custom furniture, Thane',
  },
  {
    quote: 'Guests notice the lighting before they open the menu. The space has the warmth we were hoping for.',
    name: 'Arjun Nair',
    project: 'Restaurant, Andheri',
  },
  {
    quote: 'Our small 2 BHK feels twice as open now. The storage ideas were clever and beautifully finished.',
    name: 'Kavita Deshmukh',
    project: '2 BHK, Nerul',
  },
  {
    quote: 'The new layout changed how our team works. It looks polished and is easy to look after.',
    name: 'Imran Shaikh',
    project: 'Office, Belapur',
  },
]

export const testimonials = import.meta.env.DEV && !published.length ? samples : published
