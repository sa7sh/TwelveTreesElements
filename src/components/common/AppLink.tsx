import type { ReactNode, MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { hashIdFromTo, queueScrollToHash } from '../../lib/scrollToHash'

type Props = {
  to: string
  children: ReactNode
  className?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  /** When true, set aria-current=page for matching path (ignores hash). */
  end?: boolean
}

function pathOnly(to: string) {
  return to.split('#')[0] || '/'
}

export function AppLink({
  to,
  children,
  className = '',
  onClick,
  end = false,
}: Props) {
  const { pathname } = useLocation()
  const base = pathOnly(to)
  const hasHash = to.includes('#')
  const isCurrent = hasHash
    ? false
    : end || base === '/'
      ? pathname === base
      : pathname === base || pathname.startsWith(`${base}/`)

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    const id = hashIdFromTo(to)
    if (!id || pathname !== base) return
    queueScrollToHash(id)
  }

  return (
    <Link
      to={to}
      className={className}
      onClick={handleClick}
      aria-current={isCurrent ? 'page' : undefined}
    >
      {children}
    </Link>
  )
}
