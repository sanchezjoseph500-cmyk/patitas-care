import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Section from '../components/Section'
import TipArtwork from '../components/TipArtwork'
import usePageTitle from '../hooks/usePageTitle'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  InfoIcon,
  PhoneIcon,
} from '../components/icons'
import { tips } from '../data/tips'
import { siteInfo } from '../data/siteData'

export default function TipDetail() {
  const { id } = useParams()
  const tip = tips.find((item) => item.id === id)
  usePageTitle(tip ? `${tip.title} | Patitas Care` : 'Consejo no encontrado | Patitas Care')

  if (!tip) {
    return (
      <Section className="py-20 sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary">
            ¿?
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            No encontramos ese consejo
          </h1>
          <p className="mt-3 text-base leading-7 text-muted">
            El artículo que buscas no está disponible o cambió de dirección. Puedes explorar todos
            nuestros consejos de cuidado.
          </p>
          <Button to="/consejos" className="mt-6">
            <ArrowLeftIcon className="h-4 w-4" />
            Volver a consejos
          </Button>
        </div>
      </Section>
    )
  }

  const relatedTips = tips.filter((item) => item.id !== tip.id).slice(0, 2)

  return (
    <Section className="pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <nav aria-label="Ruta de navegación" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link to="/" className="rounded-sm hover:text-primary">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/consejos" className="rounded-sm hover:text-primary">
              Consejos
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-[16rem] truncate text-ink sm:max-w-md">
            {tip.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
        <article>
          <header>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Badge tone="primary">{tip.category}</Badge>
              <span className="flex items-center gap-1.5 text-sm text-muted">
                <CalendarIcon className="h-4 w-4" />
                {tip.date}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-muted">
                <ClockIcon className="h-4 w-4" />
                {tip.readingTime}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {tip.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted">{tip.intro}</p>

            <div className="mt-6 flex items-center gap-3 border-y border-line py-4">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary"
              >
                {tip.author
                  .replace('Dra. ', '')
                  .replace('Dr. ', '')
                  .split(' ')
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <p className="text-sm text-muted">
                Por <span className="font-medium text-ink">{tip.author}</span> · Equipo
                veterinario de Patitas Care
              </p>
            </div>
          </header>

          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <TipArtwork icon={tip.icon} />
          </div>

          <div className="mt-8 space-y-8">
            {tip.sections.map((section) => (
              <section key={section.heading} aria-labelledby={`seccion-${section.heading}`}>
                <h2
                  id={`seccion-${section.heading}`}
                  className="font-display text-xl font-bold text-ink sm:text-2xl"
                >
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-2xl border border-line bg-surface p-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {tip.callout && (
            <aside className="mt-8 rounded-2xl border border-accent/30 bg-accent/10 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-primary shadow-sm">
                  <InfoIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">{tip.callout.title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-ink/80">{tip.callout.text}</p>
                </div>
              </div>
            </aside>
          )}

          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/consejos"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Todos los consejos
            </Link>
            <p className="text-xs leading-5 text-muted">
              Este contenido es informativo y no reemplaza una consulta veterinaria.
            </p>
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <h2 className="font-display text-lg font-bold text-ink">¿Quieres resolver una duda?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Agenda una cita y conversa con nuestro equipo sobre lo que observaste en casa.
            </p>
            <Button to="/cita" className="mt-4 w-full">
              Agendar cita
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <a
              href={siteInfo.phoneHref}
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/25 px-4 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
            >
              <PhoneIcon className="h-4 w-4" />
              {siteInfo.phone}
            </a>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-lg font-bold text-ink">Más para leer</h2>
            <ul className="mt-3 divide-y divide-line">
              {relatedTips.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/consejos/${item.id}`}
                    className="group flex min-h-12 items-start gap-2 py-3 text-sm font-medium leading-6 text-muted transition-colors hover:text-primary"
                  >
                    <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>

          <div className="rounded-2xl bg-primary p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Urgencias 24 h
            </p>
            <p className="mt-2 font-display text-lg font-bold leading-snug text-white">
              Si tu mascota necesita ayuda inmediata, llámanos.
            </p>
            <a
              href={siteInfo.phoneHref}
              className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              <PhoneIcon className="h-4 w-4" />
              Llamar a urgencias
            </a>
          </div>
        </aside>
      </div>
    </Section>
  )
}
