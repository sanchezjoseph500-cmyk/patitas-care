import { AlertCircleIcon } from './icons'

export default function FormField({
  id,
  label,
  as: Tag = 'input',
  type = 'text',
  required = false,
  error,
  hint,
  children,
  className = '',
  ...props
}) {
  const describedBy =
    [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') ||
    undefined

  const fieldClasses = [
    'block w-full rounded-xl border bg-surface px-3.5 text-base text-ink shadow-sm transition-colors placeholder:text-muted/70 focus:border-primary focus:outline-none',
    error ? 'border-red-500 bg-red-50/40' : 'border-muted/60',
    Tag === 'textarea' ? 'min-h-32 py-3' : 'min-h-12 py-2.5',
    Tag === 'select' ? 'cursor-pointer pr-10' : '',
  ].join(' ')

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-1 text-primary">
              *
            </span>
            <span className="sr-only"> (obligatorio)</span>
          </>
        )}
      </label>

      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm leading-5 text-muted">
          {hint}
        </p>
      )}

      <Tag
        id={id}
        name={id}
        type={Tag === 'input' ? type : undefined}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={fieldClasses}
        {...props}
      >
        {children}
      </Tag>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-700"
        >
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
