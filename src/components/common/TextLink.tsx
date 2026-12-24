import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { hashIdFromTo, queueScrollToHash } from '../../lib/scrollToHash'

type Props = {
  children: ReactNode
  href: string
  className?: string
  external?: boolean
}

function isInternal(href: string) {
  return href.startsWith('/') || href.startsWith('#')
}

export function TextLink({
  children,
  href,
  className = '',
  external = false,
}: Props) {
  const { pathname } = useLocation()
  const classes = `inline-flex min-h-11 items-center font-sans text-body-sm text-ink underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline focus-visible:text-accent decoration-from-font [&:hover]:decoration-accent ${className}`

  if (external || !isInternal(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : undefined)}
      >
        {children}
      </a>
    )
  }

  const to = href.startsWith('#') ? `/${href}` : href

  return (
    <Link
      to={to}
      className={classes}
      onClick={() => {
        const id = hashIdFromTo(to)
        if (!id || pathname !== (to.split('#')[0] || '/')) return
        queueScrollToHash(id)
      }}
    >
      {children}
    </Link>
  )
}
