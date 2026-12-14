import { useMemo, useRef, useState } from 'react'
import Badge from '../../components/Badge'
import Card from '../../components/Card'
import DataTable from '../../components/DataTable'
import usePageTitle from '../../hooks/usePageTitle'
import {
  CatIcon,
  DogIcon,
  PhoneIcon,
  SearchIcon,
  UserIcon,
} from '../../components/icons'
import { patients } from '../../data/patients'

export default function Patients() {
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(patients[0]?.id ?? null)
  const detailRef = useRef(null)
  usePageTitle('Pacientes | Panel Patitas Care')

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return patients

    return patients.filter((patient) =>
      [patient.name, patient.owner, patient.breed, patient.species]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [search])

  const selectedPatient = patients.find((patient) => patient.id === selectedId) ?? patients[0]

  function selectPatient(id) {
    setSelectedId(id)

    if (window.matchMedia?.('(max-width: 1535px)').matches) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    }
  }

  const columns = [
    {
      key: 'patient',
      header: 'Paciente',
      render: (patient) => {
        const Icon = patient.species === 'Gato' ? CatIcon : DogIcon
        return (
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
            >
              <Icon className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-medium text-ink">{patient.name}</span>
              <span className="mt-0.5 block text-xs text-muted">{patient.breed}</span>
            </span>
          </div>
        )
      },
    },
    {
      key: 'species',
      header: 'Especie',
      render: (patient) => <Badge tone="neutral">{patient.species}</Badge>,
    },
    {
      key: 'age',
      header: 'Edad',
      render: (patient) => <span className="whitespace-nowrap">{patient.age}</span>,
    },
    {
      key: 'owner',
      header: 'Dueño',
      render: (patient) => (
        <span className="block max-w-44">
          <span className="block font-medium text-ink">{patient.owner}</span>
          <span className="mt-0.5 block text-xs text-muted">{patient.phone}</span>
        </span>
      ),
    },
    {
      key: 'lastVisit',
      header: 'Última visita',
      render: (patient) => (
        <span className="whitespace-nowrap">{patient.lastVisit}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Detalle',
      render: (patient) => (
        <button
          type="button"
          onClick={() => selectPatient(patient.id)}
          aria-pressed={selectedPatient?.id === patient.id}
          aria-controls="ficha-paciente"
          className={`inline-flex min-h-10 items-center rounded-lg border px-3 text-sm font-medium transition-colors ${
            selectedPatient?.id === patient.id
              ? 'border-primary/30 bg-primary/10 text-primary'
              : 'border-line bg-surface text-muted hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
          }`}
        >
          Ver ficha
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Historias clínicas</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Pacientes
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Consulta los datos de contacto y el historial de los pacientes de la clínica.
        </p>
      </div>

      <Card className="p-4 sm:p-5">
        <label htmlFor="buscar-pacientes" className="mb-2 block text-sm font-medium text-ink">
          Buscar pacientes
        </label>
        <div className="relative max-w-xl">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          />
          <input
            id="buscar-pacientes"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nombre, dueño, especie o raza"
            className="min-h-11 w-full rounded-xl border border-line bg-surface pl-10 pr-3 text-sm text-ink shadow-sm placeholder:text-muted/70 focus:border-primary focus:outline-none"
          />
        </div>
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {filteredPatients.length}{' '}
          {filteredPatients.length === 1 ? 'paciente encontrado' : 'pacientes encontrados'} de{' '}
          {patients.length} en total.
        </p>
      </Card>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_21rem] 2xl:items-start">
        <DataTable
          columns={columns}
          rows={filteredPatients}
          rowKey={(patient) => patient.id}
          caption="Listado de pacientes con especie, edad, dueño y última visita."
          emptyMessage="No encontramos pacientes con ese término de búsqueda."
          minWidthClass="min-w-[48rem]"
        />

        {selectedPatient && (
          <Card
            ref={detailRef}
            id="ficha-paciente"
            className="scroll-mt-24 overflow-hidden"
          >
            <div className="border-b border-line bg-gradient-to-br from-primary/10 via-teal-50 to-canvas p-5">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface text-primary shadow-sm"
                >
                  {selectedPatient.species === 'Gato' ? (
                    <CatIcon className="h-6 w-6" />
                  ) : (
                    <DogIcon className="h-6 w-6" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-primary">
                    Ficha del paciente
                  </p>
                  <h2 className="mt-0.5 font-display text-2xl font-extrabold text-ink">
                    {selectedPatient.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-muted">
                    {selectedPatient.breed} · {selectedPatient.sex}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="primary">{selectedPatient.species}</Badge>
                <Badge tone="neutral">{selectedPatient.age}</Badge>
                <Badge tone="neutral">{selectedPatient.weight}</Badge>
              </div>
            </div>

            <div className="p-5">
              <div className="rounded-xl border border-line bg-canvas p-3.5">
                <p className="flex items-center gap-2 text-xs font-medium text-muted">
                  <UserIcon className="h-4 w-4 text-primary" />
                  Dueño
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">{selectedPatient.owner}</p>
                <a
                  href={`tel:${selectedPatient.phone.replace(/\s/g, '')}`}
                  className="mt-1 inline-flex min-h-8 items-center gap-1.5 rounded text-xs font-medium text-primary underline-offset-4 hover:underline"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  {selectedPatient.phone}
                </a>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs font-medium text-muted">Última visita</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {selectedPatient.lastVisit}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-muted">Alergias</dt>
                  <dd className="mt-1 text-sm leading-5 text-ink">{selectedPatient.allergies}</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-line pt-5">
                <h3 className="font-display text-base font-bold text-ink">Historial clínico</h3>
                <ol className="mt-4 space-y-4">
                  {selectedPatient.history.map((entry) => (
                    <li key={`${entry.date}-${entry.title}`} className="relative pl-5">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-primary"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[4px] top-4 w-px bg-line"
                      />
                      <p className="text-xs font-medium text-muted">{entry.date}</p>
                      <p className="mt-0.5 text-sm font-semibold text-ink">{entry.title}</p>
                      <p className="mt-1 text-xs leading-5 text-muted">{entry.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
