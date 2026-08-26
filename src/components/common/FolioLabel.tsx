import type { HTMLAttributes, ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Bronze rule above the folio (elevated / craft rhythm). */
  mark?: boolean
} & HTMLAttributes<HTMLParagraphElement>

export function FolioLabel({
  children,
  className = '',
  mark = false,
  ...rest
}: Props) {
  return (
    <p
      className={`font-sans text-caption font-medium tracking-[0.08em] uppercase text-ink-subtle ${
        mark ? 'folio-mark' : ''
      } ${className}`.trim()}
      {...rest}
    >
      {children}
    </p>
  )
}
