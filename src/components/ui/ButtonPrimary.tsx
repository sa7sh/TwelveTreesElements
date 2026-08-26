import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Magnetic } from '../common/Magnetic'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  magnetic?: boolean
}

export function ButtonPrimary({
  children,
  className = '',
  magnetic = true,
  ...rest
}: Props) {
  const button = (
    <button
      type="submit"
      className={`inline-flex min-h-11 items-center justify-center bg-ink px-6 py-3 font-sans text-body-sm font-medium text-bg transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...rest}
    >
      {children}
    </button>
  )

  if (!magnetic) return button

  return <Magnetic>{button}</Magnetic>
}
