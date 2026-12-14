import { useMemo, useState } from 'react'
import Badge from '../../components/Badge'
import Card from '../../components/Card'
import DataTable from '../../components/DataTable'
import useAppointments from '../../hooks/useAppointments'
import usePageTitle from '../../hooks/usePageTitle'
import { CalendarIcon, SearchIcon } from '../../components/icons'
import {
  appointmentStatuses,
  formatDateShort,
  formatTime,
  statusTones,
} from '../../data/appointments'

export default function Appointments() {
  const { appointments, updateStatus } = useAppointments()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [announcement, setAnnouncement] = useState('')
  usePageTitle('Citas | Panel Patitas Care')

  const filteredAppointments = useMemo(() => {
    const query = search.trim().toLowerCase()

    return appointments
      .filter((appointment) => {
        const matchesStatus =
          statusFilter === 'Todos' || appointment.status === statusFilter
        const haystack = [
          appointment.ownerName,
          appointment.petName,
          appointment.service,
          appointment.phone,
        ]
          .join(' ')
          .toLowerCase()
        const matchesSearch = !query || haystack.includes(query)
        return matchesStatus && matchesSearch
      })
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
  }, [appointments, search, statusFilter])

  function handleStatusChange(appointment, nextStatus) {
    updateStatus(appointment.id, nextStatus)
    setAnnouncement(
      `La cita de ${appointment.petName} cambió a estado ${nextStatus}.`,
    )
  }

  const columns = [
    {
      key: 'date',
      header: 'Fecha y hora',
      render: (appointment) => (
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"
          >
            <CalendarIcon className="h-4 w-4" />
          </span>
          <span>
            <span className="block whitespace-nowrap font-medium text-ink">
              {formatDateShort(appointment.date)}
            </span>
            <span className="mt-0.5 block text-xs text-muted">
              {formatTime(appointment.time)}
            </span>
          </span>
        </div>
      ),
    },
    {
      key: 'patient',
      header: 'Paciente',
      render: (appointment) => (
        <div>
          <p className="font-medium text-ink">{appointment.petName}</p>
          <p className="mt-0.5 text-xs text-muted">{appointment.species}</p>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Dueño',
      render: (appointment) => (
        <div>
          <p className="font-medium text-ink">{appointment.ownerName}</p>
          <p className="mt-0.5 whitespace-nowrap text-xs text-muted">{appointment.phone}</p>
        </div>
      ),
    },
    {
      key: 'service',
      header: 'Servicio',
      render: (appointment) => (
        <span className="whitespace-nowrap">{appointment.service}</span>
      ),
    },
    {
      key: 'status',
      header: 'Estado',
      render: (appointment) => (
        <Badge tone={statusTones[appointment.status]}>{appointment.status}</Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actualizar estado',
      render: (appointment) => (
        <div className="w-40">
          <label htmlFor={`status-${appointment.id}`} className="sr-only">
            Cambiar estado de la cita de {appointment.petName}
          </label>
          <select
            id={`status-${appointment.id}`}
            value={appointment.status}
            onChange={(event) => handleStatusChange(appointment, event.target.value)}
            className="min-h-10 w-full cursor-pointer rounded-lg border border-line bg-surface px-2.5 text-sm text-ink shadow-sm focus:border-primary focus:outline-none"
          >
            {appointmentStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Agenda de la clínica</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Citas
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Consulta y actualiza el estado de las citas. Las solicitudes creadas desde el sitio
          aparecen aquí automáticamente.
        </p>
      </div>

      <Card className="p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <label htmlFor="buscar-citas" className="mb-2 block text-sm font-medium text-ink">
              Buscar citas
            </label>
            <div className="relative">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              />
              <input
                id="buscar-citas"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por mascota, dueño, teléfono o servicio"
                className="min-h-11 w-full rounded-xl border border-line bg-surface pl-10 pr-3 text-sm text-ink shadow-sm placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filtrar-estado" className="mb-2 block text-sm font-medium text-ink">
              Filtrar por estado
            </label>
            <select
              id="filtrar-estado"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="min-h-11 w-full cursor-pointer rounded-xl border border-line bg-surface px-3 text-sm text-ink shadow-sm focus:border-primary focus:outline-none"
            >
              <option value="Todos">Todos los estados</option>
              {appointmentStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {filteredAppointments.length}{' '}
          {filteredAppointments.length === 1 ? 'cita encontrada' : 'citas encontradas'} de{' '}
          {appointments.length} en total.
        </p>
      </Card>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <DataTable
        columns={columns}
        rows={filteredAppointments}
        rowKey={(appointment) => appointment.id}
        caption="Listado de citas de Patitas Care con fecha, paciente, dueño, servicio y estado."
        emptyMessage="No encontramos citas que coincidan con los filtros. Prueba con otro término o estado."
        minWidthClass="min-w-[56rem]"
      />
    </div>
  )
}
