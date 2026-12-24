import { SITE } from '../constants/site'

/** `*Label:* value`, asterisks are WhatsApp bold. */
export function whatsappLine(label: string, value: string) {
  return `*${label}:* ${value.trim()}`
}

/** WhatsApp chat with the studio, pre-filled with these lines. */
export function whatsappMessageHref(lines: readonly string[]) {
  return `${SITE.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`
}
