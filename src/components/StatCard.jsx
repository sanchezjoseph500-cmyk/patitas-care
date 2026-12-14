import Card from './Card'
import { ArrowDownIcon, ArrowUpIcon } from './icons'

const toneClasses = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-ink',
  green: 'bg-green-100 text-green-700',
  slate: 'bg-slate-100 text-slate-700',
}

const trendClasses = {
  up: 'text-green-700',
  down: 'text-red-700',
  neutral: 'text-muted',
}

export default function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = 'primary',
  trend,
}) {
  return (
    <Card as="article" className="p-5 transition duration-200 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${toneClasses[tone] ?? toneClasses.primary}`}
        >
          {Icon && <Icon className="h-5 w-5" />}
        </span>

        {trend && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${trendClasses[trend.direction] ?? trendClasses.neutral}`}
          >
            {trend.direction === 'up' && <ArrowUpIcon className="h-3.5 w-3.5" />}
            {trend.direction === 'down' && <ArrowDownIcon className="h-3.5 w-3.5" />}
            {trend.label}
          </span>
        )}
      </div>

      <p className="mt-5 text-sm font-medium text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">{value}</p>
      {helper && <p className="mt-1.5 text-xs leading-5 text-muted">{helper}</p>}
    </Card>
  )
}
