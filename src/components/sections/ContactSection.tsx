import { useState, type FormEvent } from 'react'
import { FolioLabel } from '../common/FolioLabel'
import { TextLink } from '../common/TextLink'
import { ButtonPrimary } from '../ui/ButtonPrimary'
import { FormField, FormStatus, FormTextarea } from '../ui/FormField'
import { SectionShell } from '../layout/SectionShell'
import { SITE } from '../../constants/site'
import { useReveal } from '../../hooks/useReveal'
import {
  CONTACT_FALLBACK_ERROR,
  readContactPayload,
  submitContact,
} from '../../lib/submitContact'

type ContactStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ContactSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })
  const [status, setStatus] = useState<ContactStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const form = event.currentTarget
    setStatus('submitting')
    setErrorMessage('')

    try {
      const result = await submitContact(readContactPayload(form))
      if (!result.ok) {
        setStatus('error')
        setErrorMessage(result.error ?? CONTACT_FALLBACK_ERROR)
        return
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage(CONTACT_FALLBACK_ERROR)
    }
  }

  const submitting = status === 'submitting'

  return (
    <SectionShell
      id="contact"
      ariaLabelledby="contact-heading"
      width="default"
      className="pt-s10 pb-nav-safe md:pb-s10"
    >
      <div ref={ref} className="grid gap-s8 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <form className="space-y-s5" onSubmit={onSubmit} noValidate>
            <FormField
              id="firstName"
              label="First name"
              name="firstName"
              autoComplete="given-name"
              required
            />
            <FormField
              id="email"
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <FormField
              id="phone"
              label="Phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
            />
            <FormTextarea
              id="message"
              label="Message"
              name="message"
              required
            />
            <div className="pt-s1">
              <ButtonPrimary disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : 'Send message'}
              </ButtonPrimary>
            </div>
            {status === 'success' ? (
              <FormStatus>Thank you — we will reply shortly.</FormStatus>
            ) : null}
            {status === 'error' ? (
              <FormStatus tone="danger">{errorMessage}</FormStatus>
            ) : null}
          </form>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <FolioLabel data-reveal-item>Contact</FolioLabel>
          <h2
            id="contact-heading"
            data-reveal-item
            className="mt-s4 font-sans text-title font-semibold text-ink"
          >
            Tell us about your project.
          </h2>
          <div data-reveal-item className="mt-s6 space-y-s4">
            <TextLink href={SITE.phoneHref} className="text-title font-semibold">
              {SITE.phone}
            </TextLink>
            <div>
              <TextLink href={SITE.emailHref}>{SITE.email}</TextLink>
            </div>
            <p className="max-w-[40ch] font-sans text-body-sm text-ink-muted">
              {SITE.address}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
