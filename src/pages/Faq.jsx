import Accordion from '../components/Accordion'
import Button from '../components/Button'
import Card from '../components/Card'
import Section from '../components/Section'
import usePageTitle from '../hooks/usePageTitle'
import {
  ArrowRightIcon,
  ChatBubbleIcon,
  ClockIcon,
  HeartIcon,
  PhoneIcon,
} from '../components/icons'
import { faqs } from '../data/faqs'
import { siteInfo } from '../data/siteData'

export default function Faq() {
  usePageTitle('Preguntas frecuentes | Patitas Care')

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="preguntas-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative max-w-3xl pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
          <p className="eyebrow">
            <HeartIcon className="h-4 w-4" />
            Estamos para ayudarte
          </p>
          <h1
            id="preguntas-titulo"
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            Preguntas frecuentes
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Reunimos las dudas que más nos escriben las familias. Si no encuentras tu respuesta,
            comunícate con nosotros: con gusto te orientamos.
          </p>
        </div>
      </Section>

      <Section className="pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24" aria-labelledby="lista-preguntas">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2
                id="lista-preguntas"
                className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
              >
                Todo lo que necesitas saber
              </h2>
              <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {faqs.length} respuestas
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">
              Toca una pregunta para leer la respuesta completa.
            </p>
            <div className="mt-6">
              <Accordion items={faqs} idBase="preguntas-frecuentes" defaultOpenIndex={0} />
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-ink">
                <ChatBubbleIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-ink">
                ¿Tienes otra pregunta?
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Escríbenos o llámanos. Nuestro equipo puede ayudarte a elegir el servicio adecuado
                o resolver dudas sobre la visita.
              </p>
              <Button to="/contacto" className="mt-5 w-full">
                Escribirnos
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

            <div className="rounded-2xl bg-primary p-6 text-white">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                <ClockIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-white">
                Urgencias, sin espera
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/90">
                Atendemos urgencias las 24 horas, todos los días del año. Llámanos antes de venir.
              </p>
              <a
                href={siteInfo.phoneHref}
                className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
              >
                <PhoneIcon className="h-4 w-4" />
                Llamar ahora
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
