import { useEffect, useRef, useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import FormField from '../components/FormField'
import Section from '../components/Section'
import useAppointments from '../hooks/useAppointments'
import usePageTitle from '../hooks/usePageTitle'
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from '../components/icons'
import { appointmentSlots, toISODate } from '../data/appointments'
import { services } from '../data/services'
import { siteInfo } from '../data/siteData'

const initialValues = {
  ownerName: '',
  phone: '',
  petName: '',
  species: '',
  service: '',
  date: '',
  time: '',
  message: '',
}

const fieldOrder = ['ownerName', 'phone', 'petName', 'species', 'service', 'date', 'time', 'message']

function formatLongDate(value) {
  if (!value) return ''

  const date = new Date(`${value}T12:00:00`)
  const formatted = new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

function validate(values, today) {
  const errors = {}
  const ownerName = values.ownerName.trim()
  const petName = values.petName.trim()
  const phone = values.phone.trim()
  const phoneDigits = phone.replace(/\D/g, '')

  if (!ownerName) {
    errors.ownerName = 'Escribe el nombre del dueño o la dueña.'
  } else if (ownerName.length < 2) {
    errors.ownerName = 'El nombre debe tener al menos 2 caracteres.'
  }

  if (!phone) {
    errors.phone = 'Escribe un teléfono de contacto.'
  } else if (!/^[+\d\s().-]+$/.test(phone)) {
    errors.phone = 'Usa solo números, espacios y los signos + ( ) - .'
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Introduce un teléfono válido de 7 a 15 dígitos.'
  }

  if (!petName) {
    errors.petName = 'Escribe el nombre de tu mascota.'
  } else if (petName.length < 2) {
    errors.petName = 'El nombre debe tener al menos 2 caracteres.'
  }

  if (!values.species) {
    errors.species = 'Selecciona la especie de tu mascota.'
  }

  if (!values.service || !services.some((service) => service.id === values.service)) {
    errors.service = 'Selecciona un servicio.'
  }

  if (!values.date) {
    errors.date = 'Elige una fecha para la cita.'
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < today) {
    errors.date = 'La fecha debe ser hoy o posterior.'
  }

  if (!values.time) {
    errors.time = 'Elige uno de los horarios disponibles.'
  } else if (!appointmentSlots.some((slot) => slot.value === values.time)) {
    errors.time = 'El horario seleccionado no está disponible.'
  }

  if (values.message.trim().length > 500) {
    errors.message = 'El mensaje no puede superar los 500 caracteres.'
  }

  return errors
}

export default function Appointment() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)
  const [storageWarning, setStorageWarning] = useState(false)
  const formRef = useRef(null)
  const confirmationRef = useRef(null)
  const today = toISODate()
  const { addAppointment } = useAppointments()

  usePageTitle('Agendar cita | Patitas Care')

  useEffect(() => {
    if (submitted) {
      confirmationRef.current?.focus()
    }
  }, [submitted])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[name]
        return next
      })
    }
  }

  function handleTimeSelect(time) {
    setValues((current) => ({ ...current, time }))

    if (errors.time) {
      setErrors((current) => {
        const next = { ...current }
        delete next.time
        return next
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values, today)
    setErrors(nextErrors)

    const firstError = fieldOrder.find((field) => nextErrors[field])
    if (firstError) {
      window.requestAnimationFrame(() => {
        const target =
          firstError === 'time'
            ? document.getElementById('time-group')
            : document.getElementById(firstError)
        target?.focus()
      })
      return
    }

    const selectedService = services.find((service) => service.id === values.service)
    const { appointment, saved } = addAppointment({
      ownerName: values.ownerName.trim(),
      phone: values.phone.trim(),
      petName: values.petName.trim(),
      species: values.species,
      service: selectedService.name,
      date: values.date,
      time: values.time,
      notes: values.message.trim() || 'Sin observaciones adicionales.',
    })

    setStorageWarning(!saved)
    setSubmitted(appointment)
  }

  function startOver() {
    setValues(initialValues)
    setErrors({})
    setSubmitted(null)
    setStorageWarning(false)
    window.requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const selectedService = submitted
    ? services.find((service) => service.name === submitted.service)
    : null
  const firstName = submitted?.ownerName?.trim().split(/\s+/)[0]

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="cita-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative max-w-3xl pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
          <p className="eyebrow">
            <CalendarIcon className="h-4 w-4" />
            Agendar una cita
          </p>
          <h1
            id="cita-titulo"
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            Reserva un momento para su salud
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Cuéntanos un poco sobre ti y tu mascota. Elige la fecha y el horario que mejor te
            funcionen; luego te contactaremos para confirmar la cita.
          </p>
        </div>
      </Section>

      <Section className="pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24" aria-label="Formulario de cita">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
          <div ref={formRef} className="scroll-mt-24">
            <Card className="overflow-hidden">
              {submitted ? (
                <div aria-live="polite">
                  <div className="border-b border-line bg-primary/5 px-5 py-8 sm:px-8 sm:py-10">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-white">
                      <CheckCircleIcon className="h-7 w-7" />
                    </span>
                    <p className="mt-5 text-sm font-medium text-primary">Solicitud recibida</p>
                    <h2
                      ref={confirmationRef}
                      tabIndex={-1}
                      className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink focus:outline-none sm:text-4xl"
                    >
                      Gracias, {firstName}.
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                      Recibimos la solicitud para <strong className="font-medium text-ink">{submitted.petName}</strong>{' '}
                      y quedó registrada como <Badge tone="warning">Pendiente</Badge>. Te
                      llamaremos al{' '}
                      <a
                        href={`tel:${submitted.phone.replace(/\s/g, '')}`}
                        className="rounded-sm font-medium text-primary underline-offset-4 hover:underline"
                      >
                        {submitted.phone}
                      </a>{' '}
                      para confirmar el horario.
                    </p>
                    {storageWarning && (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-700"
                      >
                        <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        No pudimos guardar la cita en este dispositivo. Llámanos para confirmarla.
                      </div>
                    )}
                  </div>

                  <div className="px-5 py-7 sm:px-8 sm:py-8">
                    <h3 className="font-display text-lg font-bold text-ink">
                      Resumen de tu solicitud
                    </h3>
                    <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                          Servicio
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {selectedService?.name ?? submitted.service}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                          Fecha y hora
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {formatLongDate(submitted.date)}
                          <br />
                          {appointmentSlots.find((slot) => slot.value === submitted.time)?.label ??
                            submitted.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                          Mascota
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {submitted.petName} · {submitted.species}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                          Contacto
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {submitted.ownerName}
                          <br />
                          {submitted.phone}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
                      <Button type="button" onClick={startOver}>
                        Agendar otra cita
                        <ArrowRightIcon className="h-4 w-4" />
                      </Button>
                      <Button to="/" variant="secondary">
                        Volver al inicio
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-8">
                  <div className="flex items-start gap-4 border-b border-line pb-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <CalendarIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-ink">Datos de la cita</h2>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Los campos con <span className="font-medium text-primary">*</span> son
                        obligatorios. Te contactaremos para confirmar el horario.
                      </p>
                    </div>
                  </div>

                  <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-6">
                    {Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                      >
                        <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                        Revisa los campos marcados antes de enviar la solicitud.
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField
                        id="ownerName"
                        label="Nombre del dueño o la dueña"
                        required
                        value={values.ownerName}
                        onChange={handleChange}
                        error={errors.ownerName}
                        autoComplete="name"
                        placeholder="Ej. Mariana Gómez"
                        maxLength={80}
                      />
                      <FormField
                        id="phone"
                        label="Teléfono de contacto"
                        type="tel"
                        inputMode="tel"
                        required
                        value={values.phone}
                        onChange={handleChange}
                        error={errors.phone}
                        autoComplete="tel"
                        placeholder="Ej. 300 812 4455"
                        maxLength={25}
                      />
                      <FormField
                        id="petName"
                        label="Nombre de la mascota"
                        required
                        value={values.petName}
                        onChange={handleChange}
                        error={errors.petName}
                        placeholder="Ej. Luna"
                        maxLength={40}
                      />
                      <FormField
                        id="species"
                        label="Especie"
                        as="select"
                        required
                        value={values.species}
                        onChange={handleChange}
                        error={errors.species}
                      >
                        <option value="">Selecciona una especie</option>
                        <option value="Perro">Perro</option>
                        <option value="Gato">Gato</option>
                      </FormField>
                      <FormField
                        id="service"
                        label="Servicio"
                        as="select"
                        required
                        value={values.service}
                        onChange={handleChange}
                        error={errors.service}
                      >
                        <option value="">Selecciona un servicio</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </FormField>
                      <FormField
                        id="date"
                        label="Fecha de la cita"
                        type="date"
                        required
                        min={today}
                        value={values.date}
                        onChange={handleChange}
                        error={errors.date}
                      />

                      <fieldset
                        id="time-group"
                        tabIndex={-1}
                        aria-invalid={errors.time ? 'true' : undefined}
                        aria-describedby={errors.time ? 'time-error' : 'time-hint'}
                        className="scroll-mt-24 sm:col-span-2"
                      >
                        <legend className="mb-2 block text-sm font-medium text-ink">
                          Hora de la cita
                          <span aria-hidden="true" className="ml-1 text-primary">
                            *
                          </span>
                          <span className="sr-only"> (obligatorio)</span>
                        </legend>
                        <p id="time-hint" className="mb-3 text-sm leading-5 text-muted">
                          Selecciona uno de los horarios disponibles.
                        </p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {appointmentSlots.map((slot) => {
                            const isSelected = values.time === slot.value
                            return (
                              <button
                                key={slot.value}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => handleTimeSelect(slot.value)}
                                className={`inline-flex min-h-11 items-center justify-center rounded-xl border px-3 text-sm font-medium transition-colors ${
                                  isSelected
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary/5'
                                }`}
                              >
                                {slot.label}
                              </button>
                            )
                          })}
                        </div>
                        {errors.time && (
                          <p
                            id="time-error"
                            role="alert"
                            className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-700"
                          >
                            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                            {errors.time}
                          </p>
                        )}
                      </fieldset>

                      <FormField
                        id="message"
                        label="Mensaje (opcional)"
                        as="textarea"
                        value={values.message}
                        onChange={handleChange}
                        error={errors.message}
                        placeholder="Cuéntanos su edad, síntomas o cualquier duda que tengas."
                        maxLength={500}
                        rows={4}
                        className="sm:col-span-2"
                      />
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex max-w-sm items-start gap-2 text-xs leading-5 text-muted">
                        <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        Usamos tus datos únicamente para gestionar esta solicitud. La información
                        se guarda en este dispositivo.
                      </p>
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Confirmar cita
                        <ArrowRightIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </Card>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <Card className="p-6">
              <h2 className="font-display text-xl font-bold text-ink">Cómo funciona</h2>
              <ol className="mt-4 space-y-4">
                <li className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    1
                  </span>
                  <p className="text-sm leading-6 text-muted">
                    Completa tus datos y selecciona el servicio, la fecha y la hora.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    2
                  </span>
                  <p className="text-sm leading-6 text-muted">
                    Recibirás una llamada para confirmar la disponibilidad.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    3
                  </span>
                  <p className="text-sm leading-6 text-muted">
                    Ven con su carné de vacunas y sus exámenes previos, si los tienes.
                  </p>
                </li>
              </ol>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-lg font-bold text-ink">Visítanos</h2>
              <ul className="mt-4 space-y-3.5 text-sm text-muted">
                <li className="flex gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <address className="not-italic leading-6">
                    {siteInfo.address}
                    <br />
                    {siteInfo.city}
                  </address>
                </li>
                <li className="flex gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a
                    href={siteInfo.phoneHref}
                    className="rounded-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {siteInfo.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="space-y-1 leading-6">
                    {siteInfo.hours.map((entry) => (
                      <p key={entry.days}>
                        <span className="font-medium text-ink">{entry.days}:</span> {entry.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </Card>

            <div className="rounded-2xl bg-primary p-6 text-white">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                <HeartIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-white">
                ¿Es una urgencia?
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/90">
                No esperes a la confirmación de una cita. Llámanos y ven de inmediato.
              </p>
              <a
                href={siteInfo.phoneHref}
                className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
              >
                <PhoneIcon className="h-4 w-4" />
                Llamar a urgencias
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
