import { useState, type FormEvent } from 'react'
import { FolioLabel } from '../common/FolioLabel'
import { ScrubRevealImage } from '../common/ScrubRevealImage'
import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { ButtonPrimary } from '../ui/ButtonPrimary'
import { FormField, FormStatus, FormTextarea } from '../ui/FormField'
import { contactImage } from '../../data/home'
import { workImageSrc, workImageSrcSet } from '../../data/work'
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
  const submitting = status === 'submitting'

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    setStatus('submitting')

    const result = await submitContact(readContactPayload(form)).catch(() => ({
      ok: false,
      error: CONTACT_FALLBACK_ERROR,
    }))
    if (result.ok) {
      form.reset()
      setStatus('success')
      return
    }
    setErrorMessage(result.error ?? CONTACT_FALLBACK_ERROR)
    setStatus('error')
  }

  return (
    <SectionShell
      id="contact"
      ariaLabelledby="closing-heading"
      width="wide"
      className="pt-s8 pb-nav-safe md:pb-s9 lg:pt-s9"
    >
      <div ref={ref}>
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-s8">
          <div className="lg:col-span-7">
            <FolioLabel mark data-reveal-item>
              Start a project
            </FolioLabel>
            <h2
              id="closing-heading"
              data-reveal-item
              className="mt-s4 max-w-[16ch] font-display text-display-l font-medium leading-[1.08] tracking-[-0.02em] text-ink lg:text-display-xl"
            >
              Tell us about the space you have in mind.
            </h2>
          </div>
        </div>

        <div className="mt-s7 lg:grid lg:grid-cols-12 lg:items-start lg:gap-s8">
          <form
            data-reveal-item
            className="lg:col-span-6"
            onSubmit={onSubmit}
            onInput={() => setStatus((current) => (current === 'submitting' ? current : 'idle'))}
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
                label="Tell us about your project: the space, location and what you need"
                name="message"
                appearance="line"
                required
              />
            </div>
            <div className="mt-s7 flex flex-wrap items-center gap-s5">
              <ButtonPrimary disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : 'Send enquiry'}
              </ButtonPrimary>
              {status === 'success' ? (
                <FormStatus>
                  Thank you. Your enquiry has been sent and we will be in touch shortly.
                </FormStatus>
              ) : null}
              {status === 'error' ? (
                <FormStatus tone="danger">{errorMessage}</FormStatus>
              ) : null}
            </div>
          </form>

          <aside
            data-reveal-item
            aria-label="Studio contact details"
            className="mt-s8 lg:col-span-5 lg:col-start-8 lg:mt-0"
          >
            <div className="hidden lg:block">
            <ScrubRevealImage
              src={workImageSrc(contactImage)}
              srcSet={workImageSrcSet(contactImage)}
              sizes="(min-width: 1440px) 520px, (min-width: 1024px) 38vw, 100vw"
              alt={contactImage.alt}
              width={contactImage.width}
              height={contactImage.height}
              plateClassName="aspect-[4/3] w-full lg:aspect-[5/4]"
              imgClassName="object-[center_55%]"
              parallax={false}
            />
            </div>
            <div className="border-t border-line pt-s5 lg:mt-s5">
              <p className="font-sans text-caption tracking-[0.08em] text-ink-subtle uppercase">
                Or contact the studio directly
              </p>
              <div className="mt-s4 space-y-s3">
                <TextLink href={SITE.emailHref}>{SITE.email}</TextLink>
                <div>
                  <TextLink href={SITE.phoneHref}>{SITE.phone}</TextLink>
                </div>
              </div>
              <address className="mt-s4 max-w-[30ch] font-sans text-caption leading-relaxed text-ink-subtle not-italic">
                <a
                  href={SITE.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {SITE.address}
                  <span className="sr-only"> (opens Google Maps)</span>
                </a>
              </address>
            </div>
          </aside>
        </div>

      </div>
    </SectionShell>
  )
}
