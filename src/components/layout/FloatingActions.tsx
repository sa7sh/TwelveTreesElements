import { useLocation } from 'react-router'
import { AppLink } from '../common/AppLink'
import { SITE } from '../../constants/site'

const pill =
  'btn-shine relative inline-flex min-h-10 items-center justify-center gap-2 overflow-hidden rounded-full px-[1.125rem] font-sans text-[0.875rem] max-[22.5rem]:px-3.5 max-[22.5rem]:text-[0.8125rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgb(28_27_25/0.45)] ring-1 ring-white/20 transition-colors duration-150 md:min-h-[2.875rem] md:px-5 md:text-[0.9375rem]'

/** WhatsApp and consultation buttons, fixed bottom right on every page except Home. */
export function FloatingActions() {
  const { pathname } = useLocation()
  if (pathname === '/') return null

  return (
    <aside
      aria-label="Quick contact"
      // One low row on phones, so the pair covers as little of the page as possible.
      className="pointer-events-none fixed right-s4 bottom-[calc(var(--nav-bottom-height)+env(safe-area-inset-bottom)+0.75rem)] z-40 flex items-end gap-s2 *:pointer-events-auto md:right-s5 md:bottom-s5 md:flex-col short:flex-row print:hidden"
    >
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${pill} bg-[#1f7a4d] hover:bg-[#18633e]`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-[1.125rem]">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41" />
        </svg>
        WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <AppLink to="/#contact" className={`${pill} bg-ink hover:bg-[#3a3733]`}>
        Book a Consultation
      </AppLink>
    </aside>
  )
}
