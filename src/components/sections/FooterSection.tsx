import { TextLink } from '../common/TextLink'
import { SectionShell } from '../layout/SectionShell'
import { NAV, SITE } from '../../constants/site'

export function FooterSection() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <SectionShell
        as="div"
        width="default"
        className="pt-s10 pb-nav-safe md:pb-s7"
      >
        <div className="grid gap-s7 md:grid-cols-2 lg:grid-cols-3">
          <p className="max-w-[40ch] font-sans text-body-sm text-ink-muted">
            {SITE.name} — luxury interiors in Mumbai &amp; Navi Mumbai.
          </p>
          <nav aria-label="Footer">
            <ul className="list-none space-y-s3 p-0">
              {NAV.map((item) => (
                <li key={item.href}>
                  <TextLink href={item.href}>{item.label}</TextLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-s3 font-sans text-body-sm text-ink-muted">
            <TextLink href={SITE.phoneHref}>{SITE.phone}</TextLink>
            <div>
              <TextLink href={SITE.emailHref}>{SITE.email}</TextLink>
            </div>
            <p>{SITE.address}</p>
          </div>
        </div>
        <p
          className="mt-s8 font-sans text-caption text-ink-subtle"
          suppressHydrationWarning
        >
          © {year} {SITE.legalName}
        </p>
      </SectionShell>
    </footer>
  )
}
