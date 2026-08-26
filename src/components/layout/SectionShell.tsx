import type { ReactNode } from 'react'

const widths = {
  text: 'max-w-[42rem]',
  default: 'max-w-[72rem]',
  wide: 'max-w-[90rem]',
  full: 'max-w-none',
} as const

type Props = {
  children: ReactNode
  width?: keyof typeof widths
  className?: string
  id?: string
  ariaLabelledby?: string
  as?: 'section' | 'footer' | 'div'
}

export function SectionShell({
  children,
  width = 'default',
  className = '',
  id,
  ariaLabelledby,
  as: Tag = 'section',
}: Props) {
  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`mx-auto w-full px-s5 md:px-s7 lg:px-s8 ${widths[width]} ${className}`}
    >
      {children}
    </Tag>
  )
}
