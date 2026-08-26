import { useState, type FormEvent } from 'react'
import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { ButtonPrimary } from '../ui/ButtonPrimary'
import { FormField, FormStatus, FormTextarea } from '../ui/FormField'
import { imageAlts, images } from '../../data/home'
import { SITE } from '../../constants/site'
import { useReveal } from '../../hooks/useReveal'
import {
  CONTACT_FALLBACK_ERROR,
  readContactPayload,
  submitContact,
} from '../../lib/submitContact'

type ContactStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ClosingChapterSection() {
  const ref = useReveal<HTMLDivElement>({ preset: 'quiet' })
  const [status, setStatus] = useState<ContactStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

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
      ariaLabelledby="closing-heading"
      width="wide"
      className="pt-s8 pb-nav-safe md:pb-s9 lg:pt-s9"
    >
      <div ref={ref}>
        <FolioLabel data-reveal-item>An invitation</FolioLabel>
        <h2
          id="closing-heading"
          data-reveal-item
          className="mt-s5 max-w-[14ch] font-display text-display-xl font-medium leading-[1.06] tracking-[-0.025em] text-ink"
        >
          What might your next space become?
        </h2>
        <p
          data-reveal-item
          className="mt-s5 max-w-[46ch] font-sans text-body leading-relaxed text-ink-muted"
        >
          Share the beginnings of your project with us. A place, a need, a
          possibility—we can start there.
        </p>

        <div className="mt-s8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-s8">
          <form
            data-reveal-item
            className="lg:col-span-6"
            onSubmit={onSubmit}
            onInput={() => {
              setStatus((current) => (current === 'submitting' ? current : 'idle'))
            }}
          >
            <div className="grid gap-s6 md:grid-cols-2">
              <FormField
                id="firstName"
                label="Your name"
                name="firstName"
                autoComplete="given-name"
                appearance="line"
                required
              />
              <FormField
                id="email"
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                appearance="line"
                required
              />
            </div>
            <div className="mt-s6">
              <FormField
                id="phone"
                label="Phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                appearance="line"
                required
              />
            </div>
            <div className="mt-s6">
              <FormTextarea
                id="message"
                label="Tell us a little about the space"
                name="message"
                appearance="line"
                required
              />
            </div>
            <div className="mt-s7 flex flex-wrap items-center gap-s5">
              <ButtonPrimary disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : 'Begin the conversation'}
              </ButtonPrimary>
              {status === 'success' ? (
                <FormStatus>
                  Your inquiry details are complete and ready for the next step.
                </FormStatus>
              ) : null}
              {status === 'error' ? (
                <FormStatus tone="danger">{errorMessage}</FormStatus>
              ) : null}
            </div>          </form>

          <aside
            data-reveal-item
            aria-label="Studio contact and craft"
            className="mt-s8 lg:col-span-5 lg:col-start-8 lg:mt-0"
          >
            <ScrubRevealImage
              src={images.philosophyDetail}
              alt={imageAlts.philosophyDetail}
              width={1400}
              height={1867}
              plateClassName="aspect-[4/5] w-full max-h-[28rem] lg:max-h-none"
              imgClassName="object-[center_35%]"
              parallax={false}
            />
            <div className="mt-s5 border-t border-line pt-s5">
              <p className="font-sans text-caption tracking-[0.08em] text-ink-subtle uppercase">
                Or speak with the studio
              </p>
              <div className="mt-s4 space-y-s3">
                <TextLink href={SITE.emailHref}>{SITE.email}</TextLink>
                <div>
                  <TextLink href={SITE.phoneHref}>{SITE.phone}</TextLink>
                </div>
              </div>
              <p className="mt-s4 max-w-[28ch] font-sans text-caption leading-relaxed text-ink-subtle">
                {SITE.address}
              </p>
            </div>
          </aside>
        </div>

        <p
          data-reveal-item
          className="mt-s8 max-w-[30ch] font-display text-display-m leading-snug text-ink lg:mt-s9"
        >
          Spaces of lasting character begin with a thoughtful first exchange.
        </p>
      </div>
    </SectionShell>
  )
}
