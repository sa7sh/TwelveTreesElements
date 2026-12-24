import { useLocation } from 'react-router'
import { AppLink } from '../common/AppLink'
import { BrandLogo } from '../common/BrandLogo'
import { SectionShell } from '../layout/SectionShell'
import { ESTIMATE_PATH } from '../../data/estimate'
import { queueScrollToHash } from '../../lib/scrollToHash'
import { FOOTER_EXPLORE, FOOTER_SERVICES, SITE } from '../../constants/site'

const INSTAGRAM_URL = 'https://www.instagram.com/twelvetreeselements/'

const linkClass =
  'inline-flex min-h-11 items-center font-sans text-body-sm text-bg/70 underline-offset-4 transition-colors duration-150 hover:text-bg hover:underline focus-visible:text-bg lg:min-h-9'

function ColumnLabel({ children }: { children: string }) {
  return (
    // Not a heading: the footer repeats on every page and is not part of its outline.
    <p className="font-sans text-caption font-medium tracking-[0.08em] text-bg/55 uppercase">
      {children}
    </p>
  )
}

type FooterNavProps = {
  id: string
  label: string
  links: readonly { label: string; href: string }[]
}

function FooterNav({ id, label, links }: FooterNavProps) {
  return (
    <nav aria-labelledby={id}>
      <div id={id}>
        <ColumnLabel>{label}</ColumnLabel>
      </div>
      <ul className="mt-s4 list-none p-0">
        {links.map((item) => (
          <li key={item.label}>
            <AppLink to={item.href} className={linkClass}>
              {item.label}
            </AppLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const inviteButton =
  'btn-shine relative inline-flex min-h-13 items-center justify-center gap-s4 overflow-hidden rounded-full border px-s6 font-sans text-body-sm font-semibold transition-colors duration-150'

function FooterInvite() {
  const onEstimatePage = useLocation().pathname === ESTIMATE_PATH
  return (
    <section aria-labelledby="footer-invite" className="text-center">
      <p className="flex items-center justify-center gap-s4 font-sans text-caption font-semibold tracking-[0.2em] text-bg/70 uppercase">
        <span aria-hidden="true" className="h-px w-10 bg-bg/40" />
        Begin your project
      </p>
      <p
        id="footer-invite"
        className="mt-s5 font-display text-display-l leading-[1.08] font-medium tracking-[-0.02em]"
      >
        Let’s compose
        <br /> your space.
      </p>
      <p className="mx-auto mt-s5 max-w-[42ch] font-sans text-body leading-relaxed text-bg/70">
        Tell us about your home or workplace, and we’ll take it from there, at whatever stage you are.
      </p>
      <div className="mx-auto mt-s7 flex max-w-[20rem] flex-col justify-center gap-s4 sm:max-w-none sm:flex-row">
        <AppLink to="/#contact" className={`${inviteButton} border-bg bg-bg text-ink`}>
          Book a Consultation
          <span aria-hidden="true">→</span>
        </AppLink>
        <AppLink
          to={ESTIMATE_PATH}
          // Already there: go back up to the top of the page.
          onClick={onEstimatePage ? () => queueScrollToHash('main') : undefined}
          className={`${inviteButton} border-bg/60 text-bg hover:border-bg`}
        >
          Get an Estimate
        </AppLink>
      </div>
    </section>
  )
}

export function FooterSection() {
  const year = new Date().getFullYear()
  // Every page but Home has the floating contact buttons: keep the last line clear of them.
  const hasFloatingActions = useLocation().pathname !== '/'

  return (
    <footer className="bg-bg-inverse text-bg">
      <SectionShell as="div" width="wide" className="pt-s9 pb-nav-safe md:pb-s6! lg:pt-s10">
        <FooterInvite />
        <div className="mt-s9 grid gap-s8 border-t border-bg/15 pt-s8 xl:grid-cols-12 xl:gap-s7">
          <div className="xl:col-span-4">
            <AppLink
              to="/"
              end
              className="inline-block opacity-90 transition-opacity duration-150 hover:opacity-100"
            >
              <BrandLogo className="h-auto w-28 brightness-0 invert md:w-32" />
            </AppLink>
            <p className="mt-s6 max-w-[30ch] font-display text-title leading-snug text-bg/85">
              Luxury interior design for homes and workplaces across Mumbai &amp; Navi Mumbai, designed
              and executed by one team.
            </p>
          </div>

          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-s7 md:grid-cols-[auto_auto_minmax(0,1fr)] md:gap-x-s8 lg:gap-x-[9rem] xl:col-span-8 xl:gap-x-[7.5rem] min-[87.5rem]:gap-x-[9rem]">
            <FooterNav id="footer-explore" label="Explore" links={FOOTER_EXPLORE} />
            <FooterNav id="footer-services" label="Services" links={FOOTER_SERVICES} />

            <div className="col-span-2 md:col-span-1">
              <ColumnLabel>Studio</ColumnLabel>
              <address className="mt-s4 font-sans text-body-sm text-bg/70 not-italic md:pt-s2">
                <p className="max-w-[34ch] leading-relaxed">
                  <a
                    href={SITE.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {SITE.address}, Maharashtra
                    <span className="sr-only"> (opens Google Maps)</span>
                  </a>
                </p>
                <ul className="mt-s2 list-none p-0">
                  <li>
                    <a href={SITE.phoneHref} className={linkClass}>
                      {SITE.phone}
                    </a>
                  </li>
                  <li>
                    <a href={SITE.emailHref} className={`${linkClass} whitespace-nowrap`}>
                      {SITE.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Instagram
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </address>
            </div>
          </div>
        </div>

        <div className={`mt-s9 flex flex-col gap-s2 border-t border-bg/15 pt-s5 font-sans text-caption text-bg/55 sm:flex-row sm:items-center ${
            hasFloatingActions ? 'mb-14 sm:gap-s6 md:mb-0' : 'sm:justify-between'
          }`}>
          <p suppressHydrationWarning>
            © {year} {SITE.legalName}
          </p>
          <p>Mumbai · Navi Mumbai</p>
        </div>
      </SectionShell>
    </footer>
  )
}
