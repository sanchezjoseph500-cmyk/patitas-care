import Badge from './Badge'
import Card from './Card'
import {
  CheckIcon,
  FlaskIcon,
  HeartPulseIcon,
  ScissorsIcon,
  SparklesIcon,
  StethoscopeIcon,
  SyringeIcon,
} from './icons'

const icons = {
  stethoscope: StethoscopeIcon,
  syringe: SyringeIcon,
  scissors: ScissorsIcon,
  sparkles: SparklesIcon,
  'heart-pulse': HeartPulseIcon,
  flask: FlaskIcon,
}

const categoryLabels = {
  salud: 'Salud',
  estetica: 'Estética',
  urgencias: 'Urgencias',
}

const categoryTones = {
  salud: 'primary',
  estetica: 'info',
  urgencias: 'danger',
}

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon] ?? StethoscopeIcon

  return (
    <Card
      as="article"
      className="group flex h-full flex-col p-6 transition duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </span>
        <span className="inline-flex shrink-0 items-center rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-ink">
          Desde {service.price}
        </span>
      </div>

      <div className="mt-5">
        <Badge tone={categoryTones[service.category] ?? 'primary'}>
          {categoryLabels[service.category] ?? 'Servicio'}
        </Badge>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-ink">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{service.description}</p>

      {service.detail && (
        <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs leading-5 text-muted">
          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {service.detail}
        </p>
      )}
    </Card>
  )
}
