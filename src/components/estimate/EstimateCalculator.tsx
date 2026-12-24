import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  AREA_LIMITS,
  estimateWhatsappHref,
  finishes,
  getEstimate,
  rooms,
  services,
  spaces,
  type EstimateAnswers,
} from '../../data/estimate'
import { scrollToHashId } from '../../lib/scrollToHash'
import { submitContact } from '../../lib/submitContact'
import { FormField } from '../ui/FormField'
import { WhatsappReady } from '../ui/WhatsappReady'

const STEPS = 6
const PANEL_ID = 'estimate-panel'

const button =
  'btn-shine relative inline-flex min-h-12 items-center justify-center gap-s3 overflow-hidden rounded-full border px-s4 whitespace-nowrap sm:px-s6 font-sans text-body-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50'

const formClass = 'flex flex-1 flex-col'

export function EstimateCalculator() {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<EstimateAnswers>({
    space: '',
    area: '',
    rooms: [],
    service: '',
    finish: '',
  })
  /** Set once the request has been handed to WhatsApp. */
  const [whatsappHref, setWhatsappHref] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const shownStep = useRef(1)

  // Take keyboard and screen reader users to the new question, and bring it into view.
  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    headingRef.current?.focus({ preventScroll: true })
    const header = document.querySelector('header')?.getBoundingClientRect().height ?? 0
    const top = document.getElementById(PANEL_ID)?.getBoundingClientRect().top ?? 0
    if (top < header || top > window.innerHeight * 0.5) scrollToHashId(PANEL_ID)
  }, [step])

  const estimate = step === STEPS ? getEstimate(answers) : null
  const back = () => setStep((s) => s - 1)
  const next = () => setStep((s) => s + 1)

  function answer(change: Partial<EstimateAnswers>) {
    setAnswers((current) => ({ ...current, ...change }))
    setWhatsappHref('')
  }

  function chooseSpace(id: string) {
    if (id !== answers.space) {
      const area = spaces.find((o) => o.id === id)?.typicalArea
      answer({ space: id, area: area ? String(area) : '' })
    }
    next()
  }

  function toggleRoom(id: string) {
    setAnswers((current) => ({
      ...current,
      rooms: current.rooms.includes(id)
        ? current.rooms.filter((r) => r !== id)
        : [...current.rooms, id],
    }))
    setWhatsappHref('')
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!estimate) return
    const data = new FormData(event.currentTarget)
    const read = (name: string) => String(data.get(name) ?? '')
    const contact = { name: read('firstName'), phone: read('phone'), email: read('email') }

    // Opened straight from the click: after a wait, browsers block it as a pop-up.
    const href = estimateWhatsappHref(estimate, contact)
    window.open(href, '_blank', 'noopener')
    setWhatsappHref(href)

    // A copy by email, in case the visitor never taps send in WhatsApp.
    submitContact({
      firstName: contact.name,
      email: contact.email,
      phone: contact.phone,
      message: [
        'Request from the estimate calculator',
        ...estimate.details.map((d) => `${d.label}: ${d.value}`),
        `Indicative range: ${estimate.range}`,
      ].join('\n'),
    }).catch(() => undefined)
  }

  const heading = (text: string) => (
    <h2
      ref={headingRef}
      tabIndex={-1}
      className="max-w-[24ch] font-display text-[1.75rem] leading-[1.1] font-medium tracking-[-0.02em] text-balance md:text-[2.25rem] text-ink outline-none!"
    >
      {text}
    </h2>
  )

  return (
    <div
      id={PANEL_ID}
      className="flex flex-col rounded-[1.5rem] border border-line/70 bg-bg-elevated p-s5 shadow-[0_24px_60px_-32px_rgb(28_27_25/0.28)] md:p-s6 lg:min-h-[31rem]"
    >
      <div className="flex justify-between gap-s3 whitespace-nowrap font-sans text-caption font-medium tracking-[0.14em] max-[22.5rem]:tracking-[0.06em] text-ink-muted uppercase">
        <p>
          Step {step} of {STEPS}
        </p>
        <p>Indicative only</p>
      </div>
      <div
        role="progressbar"
        aria-label="Estimate progress"
        aria-valuemin={1}
        aria-valuemax={STEPS}
        aria-valuenow={step}
        className="mt-s4 grid grid-cols-6 gap-1.5"
      >
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className="h-[3px] overflow-hidden rounded-full bg-line">
            <span
              className={`block h-full origin-left rounded-full bg-accent transition-transform duration-500 ease-out motion-reduce:transition-none ${
                i < step ? '' : 'scale-x-0'
              }`}
            />
          </span>
        ))}
      </div>

      {/* Keyed so each question eases in. */}
      <div key={step} className="step-in mt-s6 flex flex-1 flex-col">
        {estimate ? (
          <div className="mb-s5 rounded-2xl bg-bg-inverse p-s5 text-bg">
            <p className="font-sans text-caption font-medium tracking-[0.14em] text-bg/70 uppercase">
              Your indicative range
            </p>
            <p className="mt-s3 font-display text-[1.5rem] leading-[1.15] font-medium tracking-[-0.02em] md:text-[2.75rem] lg:text-[2rem] xl:text-[2.75rem]">
              {estimate.range}
            </p>
            <ul className="mt-s5 flex list-none flex-wrap gap-s2 p-0 font-sans text-[0.8125rem] text-bg/85">
              {estimate.details.map(({ label, value }) => (
                <li key={label} className="rounded-2xl border border-bg/20 px-s3 py-s1">
                  {label === 'Finish' ? `${value} finish` : value}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {step === 1 ? (
          <>
            {heading('What are we designing?')}
            <OptionGrid>
              {spaces.map((o) => (
                <OptionButton key={o.id} {...o} selected={answers.space === o.id} onClick={() => chooseSpace(o.id)} />
              ))}
            </OptionGrid>
          </>
        ) : null}

        {step === 2 ? (
          <form
            className={formClass}
            onSubmit={(event) => {
              event.preventDefault()
              next()
            }}
          >
            {heading('How large is the space?')}
            <Intro id="area-hint">Carpet area in square feet, a rough figure is fine.</Intro>
            <label className="mt-s5 flex items-baseline gap-s4 border-b border-line-strong pb-s3 transition-colors duration-150 focus-within:border-ink">
              <input
                type="number"
                inputMode="numeric"
                aria-label="Carpet area in square feet"
                aria-describedby="area-hint"
                required
                min={AREA_LIMITS.min}
                max={AREA_LIMITS.max}
                value={answers.area}
                onChange={(event) => answer({ area: event.target.value })}
                className="w-full min-w-0 [appearance:textfield] bg-transparent font-display text-[3rem] leading-none font-medium tracking-[-0.02em] text-ink outline-none md:text-[3.5rem] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="shrink-0 font-sans text-body text-ink-muted">sq ft</span>
            </label>
            <div className="mt-s5 flex flex-wrap gap-s2">
              {spaces.map((o) =>
                o.typicalArea ? (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => answer({ area: String(o.typicalArea) })}
                    aria-pressed={answers.area === String(o.typicalArea)}
                    className="min-h-11 rounded-full border border-line px-s4 font-sans text-body-sm text-ink-muted transition-colors duration-150 hover:border-accent hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent-muted aria-pressed:text-ink"
                  >
                    {o.id.toUpperCase()} · ~{o.typicalArea}
                  </button>
                ) : null,
              )}
            </div>
            <StepButtons onBack={back}>
              <NextButton />
            </StepButtons>
          </form>
        ) : null}

        {step === 3 ? (
          <form
            className={formClass}
            onSubmit={(event) => {
              event.preventDefault()
              next()
            }}
          >
            {heading('Which areas matter?')}
            <Intro>Select all that apply, this shapes how much of the home we cost.</Intro>
            <OptionGrid compact>
              {rooms.map((o) => (
                <OptionButton
                  key={o.id}
                  {...o}
                  multiple
                  selected={answers.rooms.includes(o.id)}
                  onClick={() => toggleRoom(o.id)}
                />
              ))}
            </OptionGrid>
            <StepButtons onBack={back}>
              <NextButton />
            </StepButtons>
          </form>
        ) : null}

        {step === 4 ? (
          <>
            {heading('What level of involvement?')}
            <OptionGrid>
              {services.map((o) => (
                <OptionButton
                  key={o.id}
                  {...o}
                  selected={answers.service === o.id}
                  onClick={() => {
                    answer({ service: o.id })
                    next()
                  }}
                />
              ))}
            </OptionGrid>
            <StepButtons onBack={back} />
          </>
        ) : null}

        {step === 5 ? (
          <>
            {heading('What level of finish?')}
            <OptionGrid>
              {finishes.map((o) => (
                <OptionButton
                  key={o.id}
                  {...o}
                  selected={answers.finish === o.id}
                  onClick={() => {
                    answer({ finish: o.id })
                    next()
                  }}
                />
              ))}
            </OptionGrid>
            <StepButtons onBack={back} />
          </>
        ) : null}

        {step === 6 ? (
          <form className={formClass} onSubmit={send}>
            {heading('Where should we send the refined number?')}
            <Intro>
              Your range appears instantly, share your details and we'll follow up with a
              considered one.
            </Intro>
            <div className="mt-s5 grid gap-s4 md:grid-cols-2 [&_input]:min-h-13 [&_input]:rounded-xl [&_input]:bg-bg/50 [&_input]:px-s4 [&_label]:text-ink-muted">
              <FormField id="firstName" name="firstName" label="Name" autoComplete="name" maxLength={80} required />
              <FormField id="phone" name="phone" label="Phone" type="tel" autoComplete="tel" maxLength={30} required />
              <div className="md:col-span-2">
                <FormField id="email" name="email" label="Email" type="email" autoComplete="email" maxLength={254} required />
              </div>
            </div>
            <StepButtons onBack={back}>
              <button type="submit" className={`${button} border-ink bg-ink text-bg`}>
                Send on WhatsApp{' '}
                <span aria-hidden="true" className="hidden sm:inline">
                  →
                </span>
              </button>
            </StepButtons>
            {whatsappHref ? (
              <div className="mt-s5">
                <WhatsappReady href={whatsappHref} />
              </div>
            ) : null}
          </form>
        ) : null}
      </div>
    </div>
  )
}

function Intro({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-s3 font-sans text-body leading-relaxed text-ink-muted">
      {children}
    </p>
  )
}

function OptionGrid({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return (
    <div className={`mt-s5 grid gap-s3 sm:grid-cols-2 ${compact ? 'grid-cols-2' : ''}`}>{children}</div>
  )
}

type OptionButtonProps = {
  label: string
  note?: string
  selected: boolean
  /** Several can be chosen: square mark instead of a round one. */
  multiple?: boolean
  onClick: () => void
}

function OptionButton({ label, note, selected, multiple = false, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      // Hover: a bronze wash fills the card from the left, the label shifts and the mark fills in.
      className={`group relative isolate flex min-h-16 items-center justify-between gap-s3 overflow-hidden rounded-xl border bg-bg/40 px-s4 py-s2 text-left font-sans text-ink transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:origin-left before:bg-accent-muted before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:before:transition-none sm:last:odd:col-span-2 md:px-s5 ${
        selected
          ? 'border-accent'
          : 'border-line before:scale-x-0 hover:border-accent/60 hover:before:scale-x-100 focus-visible:before:scale-x-100'
      }`}
    >
      <span
        className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          selected ? '' : 'group-hover:translate-x-1'
        }`}
      >
        <span className="block text-body-sm font-semibold">{label}</span>
        {note ? (
          <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted">{note}</span>
        ) : null}
      </span>
      <span
        aria-hidden="true"
        className={`grid size-5 shrink-0 place-items-center border transition-colors duration-300 ${
          multiple ? 'rounded-md' : 'rounded-full'
        } ${selected ? 'border-accent bg-accent text-bg' : 'border-line-strong group-hover:border-accent'}`}
      >
        {selected ? (
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-3">
            <path d="m2.5 6.5 2.5 2.5 4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <span
            className={`size-2.5 scale-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-100 motion-reduce:transition-none ${
              multiple ? 'rounded-[3px]' : 'rounded-full'
            }`}
          />
        )}
      </span>
    </button>
  )
}

function StepButtons({ onBack, children }: { onBack: () => void; children?: ReactNode }) {
  return (
    <div className="mt-auto flex items-center justify-between gap-s4 pt-s6">
      <button type="button" onClick={onBack} className={`${button} border-line-strong text-ink hover:border-ink`}>
        <span aria-hidden="true">←</span> Back
      </button>
      {children}
    </div>
  )
}

function NextButton() {
  return (
    <button type="submit" className={`${button} border-ink bg-ink text-bg`}>
      Next <span aria-hidden="true">→</span>
    </button>
  )
}
