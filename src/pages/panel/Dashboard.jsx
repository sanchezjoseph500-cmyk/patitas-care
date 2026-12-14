import { Link } from 'react-router-dom'
import Badge from '../../components/Badge'
import BarChart from '../../components/BarChart'
import Card from '../../components/Card'
import DonutChart from '../../components/DonutChart'
import StatCard from '../../components/StatCard'
import useAppointments from '../../hooks/useAppointments'
import usePageTitle from '../../hooks/usePageTitle'
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  CreditCardIcon,
  HeartPulseIcon,
  UserPlusIcon,
  UsersIcon,
  WalletIcon,
} from '../../components/icons'
import {
  formatDateShort,
  formatTime,
  statusTones,
  toISODate,
} from '../../data/appointments'
import {
  recentActivity,
  serviceUsage,
  weeklyAppointments,
} from '../../data/dashboard'
import { patients } from '../../data/patients'

const activityStyles = {
  appointment: { icon: CheckCircleIcon, className: 'bg-green-100 text-green-700' },
  patient: { icon: UserPlusIcon, className: 'bg-primary/10 text-primary' },
  payment: { icon: CreditCardIcon, className: 'bg-amber-100 text-amber-700' },
  emergency: { icon: HeartPulseIcon, className: 'bg-red-100 text-red-700' },
}

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export default function Dashboard() {
  usePageTitle('Resumen | Panel Patitas Care')
  const { appointments } = useAppointments()
  const today = toISODate()

  const todayAppointments = appointments.filter(
    (appointment) => appointment.date === today && appointment.status !== 'Cancelada',
  )
  const pendingToday = todayAppointments.filter(
    (appointment) => appointment.status === 'Pendiente',
  ).length
  const upcoming = appointments
    .filter(
      (appointment) =>
        (appointment.status === 'Pendiente' || appointment.status === 'Confirmada') &&
        appointment.date >= today,
    )
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 4)

  const dateLabel = dateFormatter.format(new Date())
  const capitalizedDate = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1)

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Resumen general</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Así está Patitas Care hoy
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            {capitalizedDate} · Un vistazo al movimiento de la clínica.
          </p>
        </div>
        <Link
          to="/panel/citas"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          Ver citas
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Citas hoy"
          value={todayAppointments.length}
          helper={`${pendingToday} ${pendingToday === 1 ? 'pendiente' : 'pendientes'} por confirmar`}
          icon={CalendarIcon}
          tone="primary"
          trend={{ direction: 'up', label: '+2 vs. ayer' }}
        />
        <StatCard
          label="Pacientes activos"
          value={patients.length}
          helper="Con historia clínica actualizada"
          icon={UsersIcon}
          tone="green"
          trend={{ direction: 'up', label: '+6 este mes' }}
        />
        <StatCard
          label="Ingresos del mes"
          value="$18,4 M"
          helper="COP · Servicios y tratamientos"
          icon={WalletIcon}
          tone="accent"
          trend={{ direction: 'up', label: '+12,5 %' }}
        />
        <StatCard
          label="Urgencias del mes"
          value="14"
          helper="Atención disponible 24/7"
          icon={HeartPulseIcon}
          tone="slate"
          trend={{ direction: 'down', label: '-8 % vs. mes anterior' }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-5 sm:p-6 lg:col-span-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Citas por semana</h2>
              <p className="mt-1 text-sm text-muted">Comportamiento de las últimas cuatro semanas.</p>
            </div>
            <Badge tone="success">+8,2 %</Badge>
          </div>
          <div className="mt-5">
            <BarChart data={weeklyAppointments} />
          </div>
        </Card>

        <Card className="p-5 sm:p-6 lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-ink">Servicios más usados</h2>
          <p className="mt-1 text-sm text-muted">Distribución de atenciones del mes.</p>
          <div className="mt-5">
            <DonutChart data={serviceUsage} />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Próximas citas</h2>
              <p className="mt-1 text-sm text-muted">Los siguientes encuentros agendados.</p>
            </div>
            <Link
              to="/panel/citas"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-lg text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Ver todas
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
              No hay próximas citas registradas.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {upcoming.map((appointment) => (
                <li
                  key={appointment.id}
                  className="flex flex-wrap items-center gap-3 py-3.5 first:pt-4 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-center font-display text-primary"
                  >
                    <CalendarIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {appointment.petName} · {appointment.service}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {appointment.ownerName} · {formatDateShort(appointment.date)} ·{' '}
                      {formatTime(appointment.time)}
                    </p>
                  </div>
                  <Badge tone={statusTones[appointment.status]}>
                    {appointment.status}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Actividad reciente</h2>
              <p className="mt-1 text-sm text-muted">Últimos movimientos del equipo.</p>
            </div>
          </div>

          <ul className="mt-4 divide-y divide-line">
            {recentActivity.map((activity) => {
              const style = activityStyles[activity.type] ?? activityStyles.appointment
              const Icon = style.icon
              return (
                <li key={activity.id} className="flex items-start gap-3 py-3.5 first:pt-4 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${style.className}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink">{activity.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">{activity.detail}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted">{activity.time}</span>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
    </div>
  )
}
