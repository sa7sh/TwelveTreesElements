import { FormStatus } from './FormField'

/** Shown once a form has been handed to WhatsApp, where the visitor still taps send. */
export function WhatsappReady({ href }: { href: string }) {
  return (
    <FormStatus>
      Your details are ready in WhatsApp. Tap send there to share them with us.{' '}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-4"
      >
        Open WhatsApp again
      </a>
    </FormStatus>
  )
}
