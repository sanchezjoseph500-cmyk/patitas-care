import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Section from '../components/Section'
import TipArtwork from '../components/TipArtwork'
import usePageTitle from '../hooks/usePageTitle'
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  HeartIcon,
  PawIcon,
  PhoneIcon,
} from '../components/icons'
import { tips } from '../data/tips'
import { images, siteInfo } from '../data/siteData'

export default function Tips() {
  usePageTitle('Consejos de cuidado | Patitas Care')

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="consejos-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow">
              <PawIcon className="h-4 w-4" />
              Consejos de cuidado
            </p>
            <h1
              id="consejos-titulo"
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              Pequeños cuidados que hacen una gran diferencia
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Información clara y práctica de nuestro equipo veterinario para que puedas cuidar
              mejor a tu perro o gato, todos los días.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
              <span className="flex items-center gap-2">
                <HeartIcon className="h-4 w-4 text-primary" />
                Escrito por nuestros veterinarios
              </span>
              <span className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-primary" />
                Lecturas de 4 a 6 minutos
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
                src={images.services}
                alt="Profesional veterinaria revisando a un perro durante una consulta de cuidado preventivo."
                className="aspect-[4/3] w-full object-cover"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="absolute -bottom-5 left-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              <PawIcon className="h-4 w-4" />
              Aprende con nosotros
            </p>
          </div>
        </div>
      </Section>

      <Section className="py-14 sm:py-16 lg:py-20" aria-labelledby="lista-consejos">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <HeartIcon className="h-4 w-4" />
            Para el día a día
          </p>
          <h2
            id="lista-consejos"
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Consejos pensados para su bienestar
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Desde preparar una visita hasta reconocer una urgencia. Elige un tema y compártelo con
            quien también cuida a un peludito.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {tips.map((tip) => (
            <Card
              as="article"
              key={tip.id}
              className="group relative flex h-full flex-col overflow-hidden transition duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md"
            >
              <TipArtwork icon={tip.icon} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <Badge tone="primary">{tip.category}</Badge>
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {tip.readingTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-ink">
                  <Link
                    to={`/consejos/${tip.id}`}
                    className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-none"
                  >
                    {tip.title}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{tip.excerpt}</p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <CalendarIcon className="h-3.5 w-3.5" />
                    {tip.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Leer consejo
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-ink">
              ¿Tienes una duda que no encuentras aquí?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Nuestro equipo puede orientarte. Escríbenos o agenda una consulta para hablar de tu
              mascota con calma.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button to="/contacto" variant="secondary">
              Escribirnos
            </Button>
            <Button to="/cita">
              Agendar cita
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-muted">
          <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            Si tu mascota presenta una urgencia, llámanos al{' '}
            <a
              href={siteInfo.phoneHref}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {siteInfo.phone}
            </a>
            . Estamos disponibles 24 horas.
          </span>
        </p>
      </Section>
    </>
  )
}
