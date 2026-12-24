import type { ReactNode } from 'react'
import { scrollToHashId } from '../../lib/scrollToHash'
import { button } from './styles'

/** Button that moves to another section of this page, clear of the sticky header. */
export function SectionLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className={button}
      onClick={(event) => {
        if (scrollToHashId(to)) event.preventDefault()
      }}
    >
      {children}
    </a>
  )
}
