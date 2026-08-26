import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

type FieldProps = {
  id: string
  label: string
  error?: string
  appearance?: 'boxed' | 'line'
}

const fieldStyles = {
  boxed:
    'min-h-11 border border-line bg-bg-elevated px-s3 py-s2 focus:border-line-strong',
  line: 'min-h-12 border-0 border-b border-line bg-transparent px-0 py-s3 focus:border-ink',
} as const

export function FormField({
  id,
  label,
  error,
  appearance = 'boxed',
  ...rest
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-s2">
      <label htmlFor={id} className="font-sans text-caption font-medium text-ink-subtle">
        {label}
      </label>
      <input
        id={id}
        className={`${fieldStyles[appearance]} font-sans text-body text-ink outline-none transition-colors duration-150`}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="font-sans text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function FormTextarea({
  id,
  label,
  error,
  appearance = 'boxed',
  ...rest
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-s2">
      <label htmlFor={id} className="font-sans text-caption font-medium text-ink-subtle">
        {label}
      </label>
      <textarea
        id={id}
        className={`${fieldStyles[appearance]} min-h-28 resize-y font-sans text-body text-ink outline-none transition-colors duration-150`}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="font-sans text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function FormStatus({
  children,
  tone = 'success',
}: {
  children: ReactNode
  tone?: 'success' | 'danger'
}) {
  return (
    <p
      className={`font-sans text-body-sm ${tone === 'danger' ? 'text-danger' : 'text-success'}`}
      role={tone === 'danger' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {children}
    </p>
  )
}
