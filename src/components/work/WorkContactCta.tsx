import { Link } from 'react-router'
import { FolioLabel } from '../common/FolioLabel'
import { SITE } from '../../constants/site'

type Props = { heading: string; text: string; headingId: string }

/** Closing enquiry prompt; routes to the existing contact form on the homepage. */
export function WorkContactCta({ heading, text, headingId }: Props) {
  return (
    <div className="bg-bg-inverse px-s5 py-s8 text-bg md:px-s8 md:py-s9 lg:grid lg:grid-cols-12 lg:gap-s8 lg:px-s9 lg:py-s10">
      <div className="lg:col-span-7">
        <FolioLabel className="text-bg/55!">Start a conversation</FolioLabel>
        <h2
          id={headingId}
          className="mt-s4 max-w-[20ch] font-display text-display-l leading-[1.1] font-medium tracking-[-0.015em]"
        >
          {heading}
        </h2>
        <p className="mt-s5 max-w-[48ch] font-sans text-body leading-relaxed text-bg/75">{text}</p>
      </div>
      <div className="mt-s7 flex flex-col items-start gap-s4 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:items-end lg:justify-end">
        <Link
          to="/#contact"
          className="inline-flex min-h-12 items-center gap-s3 bg-bg px-s5 py-s2 sm:px-s6 sm:whitespace-nowrap font-sans text-body-sm font-medium text-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-bg"
        >
          Enquire about your project
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </Link>
        <p className="font-sans text-body-sm text-bg/65">
          Or call{' '}
          <a href={SITE.phoneHref} className="text-bg underline-offset-4 hover:underline">
            {SITE.phone}
          </a>
        </p>
      </div>
    </div>
  )
}
