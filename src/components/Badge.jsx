const tones = {
  neutral: 'border-slate-200 bg-slate-100 text-slate-700',
  success: 'border-green-200 bg-green-50 text-green-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-700',
  danger: 'border-red-200 bg-red-50 text-red-700',
  info: 'border-sky-200 bg-sky-50 text-sky-700',
  primary: 'border-primary/20 bg-primary/10 text-primary',
  accent: 'border-accent/30 bg-accent/15 text-ink',
}

export default function Badge({ tone = 'neutral', className = '', children, ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-5 ${tones[tone] ?? tones.neutral} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
