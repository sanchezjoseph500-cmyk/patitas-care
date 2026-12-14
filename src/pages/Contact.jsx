import { useRef, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import FormField from '../components/FormField'
import LocationMap from '../components/LocationMap'
import Section from '../components/Section'
import usePageTitle from '../hooks/usePageTitle'
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from '../components/icons'
import { images, siteInfo } from '../data/siteData'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Escribe tu nombre.'
  } else if (name.length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.'
  }

  if (!email) {
    errors.email = 'Escribe tu correo electrónico.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Introduce un correo electrónico válido.'
  }

  if (phone && !/^[+\d\s().-]+$/.test(phone)) {
    errors.phone = 'Usa solo números, espacios y los signos + ( ) - .'
  } else if (phone && (phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) {
    errors.phone = 'Introduce un teléfono válido de 7 a 15 dígitos.'
  }

  if (!message) {
    errors.message = 'Cuéntanos en qué podemos ayudarte.'
  } else if (message.length < 10) {
    errors.message = 'Escribe al menos 10 caracteres.'
  } else if (message.length > 600) {
    errors.message = 'El mensaje no puede superar los 600 caracteres.'
  }

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)
  const successRef = useRef(null)
  usePageTitle('Contacto y ubicación | Patitas Care')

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

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstError = ['name', 'email', 'phone', 'message'].find(
      (field) => nextErrors[field],
    )

    if (firstError) {
      document.getElementById(firstError)?.focus()
      return
    }

    setSubmitted(true)
    setValues(initialValues)
    window.requestAnimationFrame(() => successRef.current?.focus())
  }

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="contacto-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow">
              <MapPinIcon className="h-4 w-4" />
              Estamos cerca
            </p>
            <h1
              id="contacto-titulo"
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              Hablemos de lo que tu mascota necesita
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Escríbenos, llámanos o visítanos en Alto Prado. Estaremos felices de resolver tus
              dudas y ayudarte a elegir el mejor cuidado para tu perro o gato.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
              <span className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-primary" />
                {siteInfo.phone}
              </span>
              <span className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-primary" />
                Urgencias 24 h
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rotate-2 rounded-2xl bg-primary/10 sm:-inset-3"
            />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
              <img
                src={images.team}
                alt="Gato atigrado tranquilo cerca de una persona durante una visita a la clínica veterinaria."
                className="aspect-[4/3] w-full object-cover"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="absolute -bottom-5 left-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              <MapPinIcon className="h-4 w-4" />
              Alto Prado, Barranquilla
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24" aria-labelledby="datos-contacto">
        <h2 id="datos-contacto" className="sr-only">
          Datos de contacto y horarios
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          <Card className="p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">Dirección</h3>
            <address className="mt-2 text-sm not-italic leading-6 text-muted">
              {siteInfo.address}
              <br />
              {siteInfo.city}
            </address>
          </Card>

          <Card className="p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <PhoneIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">Teléfono y correo</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6">
              <li>
                <a
                  href={siteInfo.phoneHref}
                  className="rounded-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {siteInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteInfo.emailHref}
                  className="rounded-sm break-all text-muted underline-offset-4 hover:text-primary hover:underline"
                >
                  {siteInfo.email}
                </a>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <ClockIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">Horarios</h3>
            <dl className="mt-2 space-y-1.5 text-sm leading-6">
              {siteInfo.hours.map((entry) => (
                <div key={entry.days}>
                  <dt className="font-medium text-ink">{entry.days}</dt>
                  <dd className="text-muted">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Encuéntranos en el mapa
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Estamos en una zona de fácil acceso, con parqueadero en la calle y rutas de bus
              cercanas.
            </p>
            <div className="mt-5">
              <LocationMap />
            </div>
          </div>

          <Card className="p-5 sm:p-7">
            {submitted ? (
              <div aria-live="polite">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-white">
                  <CheckCircleIcon className="h-7 w-7" />
                </span>
                <h2
                  ref={successRef}
                  tabIndex={-1}
                  className="mt-5 font-display text-2xl font-extrabold leading-tight text-ink focus:outline-none"
                >
                  ¡Gracias por escribirnos!
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Recibimos tu mensaje. Nuestro equipo lo revisará y te responderá en el horario
                  de atención. Si tu mascota necesita ayuda urgente, llámanos ahora.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button type="button" onClick={() => setSubmitted(false)}>
                    Enviar otro mensaje
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                  <Button href={siteInfo.phoneHref} variant="secondary">
                    <PhoneIcon className="h-4 w-4" />
                    Llamar
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3 border-b border-line pb-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Envíanos un mensaje
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Completa el formulario y nos pondremos en contacto contigo.
                    </p>
                  </div>
                </div>

                <form
                  ref={formRef}
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                >
                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                    >
                      <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      Revisa los campos marcados para poder enviar tu mensaje.
                    </div>
                  )}

                  <FormField
                    id="name"
                    label="Nombre completo"
                    required
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                    placeholder="Ej. Karina Orozco"
                    maxLength={80}
                  />
                  <FormField
                    id="email"
                    label="Correo electrónico"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    maxLength={120}
                  />
                  <FormField
                    id="phone"
                    label="Teléfono (opcional)"
                    type="tel"
                    inputMode="tel"
                    value={values.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    autoComplete="tel"
                    placeholder="Ej. 300 812 4455"
                    maxLength={25}
                  />
                  <FormField
                    id="message"
                    label="Mensaje"
                    as="textarea"
                    required
                    value={values.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Cuéntanos qué necesitas o qué duda tienes sobre tu mascota."
                    rows={5}
                    maxLength={600}
                  />

                  <div className="flex flex-col gap-4 border-t border-line pt-5">
                    <p className="flex items-start gap-2 text-xs leading-5 text-muted">
                      <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Tus datos se usan únicamente para responder a tu mensaje.
                    </p>
                    <Button type="submit" className="w-full sm:w-auto">
                      Enviar mensaje
                      <ArrowRightIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </>
            )}
          </Card>
        </div>
      </Section>
    </>
  )
}
