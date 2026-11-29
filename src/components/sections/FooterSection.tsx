import { AppLink } from '../common/AppLink'
import { BrandLogo } from '../common/BrandLogo'
import { SectionShell } from '../layout/SectionShell'
import { NAV, SITE } from '../../constants/site'

const INSTAGRAM_URL = 'https://www.instagram.com/twelvetreeselements/'

const linkClass =
  'inline-flex min-h-11 items-center font-sans text-body-sm text-bg/70 underline-offset-4 transition-colors duration-150 hover:text-bg hover:underline focus-visible:text-bg md:min-h-9'

function ColumnLabel({ children }: { children: string }) {
  return (
    <h2 className="font-sans text-caption font-medium tracking-[0.08em] text-bg/55 uppercase">
      {children}
    </h2>
  )
}

export function FooterSection() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg-inverse text-bg">
      <SectionShell as="div" width="wide" className="pt-s9 pb-nav-safe md:pb-s6! lg:pt-s10">
        <div className="grid gap-s8 lg:grid-cols-12 lg:gap-s7">
          <div className="lg:col-span-5">
            <AppLink
              to="/"
              end
              className="inline-block opacity-90 transition-opacity duration-150 hover:opacity-100"
            >
              <BrandLogo className="h-auto w-28 brightness-0 invert md:w-32" />
            </AppLink>
            <p className="mt-s6 max-w-[30ch] font-display text-title leading-snug text-bg/85">
              Luxury residential and commercial interiors in Mumbai and Navi Mumbai.
            </p>
          </div>

          <div className="grid gap-s7 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:gap-x-s8 lg:col-span-7 lg:gap-x-s9">
            <nav aria-labelledby="footer-explore">
              <div id="footer-explore">
                <ColumnLabel>Explore</ColumnLabel>
              </div>
              <ul className="mt-s4 list-none p-0">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <AppLink to={item.href} className={linkClass}>
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <ColumnLabel>Contact</ColumnLabel>
              <ul className="mt-s4 list-none p-0">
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
            </div>

            <div>
              <ColumnLabel>Studio</ColumnLabel>
              <address className="mt-s4 max-w-[26ch] font-sans text-body-sm leading-relaxed text-bg/70 not-italic md:pt-s2">
                {SITE.address}
              </address>
            </div>
          </div>
        </div>

        <div className="mt-s9 flex flex-col gap-s2 border-t border-bg/15 pt-s5 font-sans text-caption text-bg/55 sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {year} {SITE.legalName}
          </p>
          <p>Mumbai · Navi Mumbai</p>
        </div>
      </SectionShell>
    </footer>
  )
}
