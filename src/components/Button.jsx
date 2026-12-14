import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary:
    'border border-primary/25 bg-surface text-primary hover:border-primary/50 hover:bg-primary/5',
  accent: 'bg-accent text-ink hover:bg-accent/90',
  ghost: 'text-ink hover:bg-ink/5',
  inverse: 'border border-white/40 text-white hover:bg-white/10',
  soft: 'bg-primary/10 text-primary hover:bg-primary/15',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

const sizes = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
}

export default function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = [
    base,
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
