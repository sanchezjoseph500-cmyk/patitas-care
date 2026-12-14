import Button from '../components/Button'
import Section from '../components/Section'
import TeamCard from '../components/TeamCard'
import usePageTitle from '../hooks/usePageTitle'
import { ArrowRightIcon, HeartIcon, PawIcon, ShieldCheckIcon } from '../components/icons'
import { team } from '../data/team'
import { images } from '../data/siteData'

export default function Team() {
  usePageTitle('Nuestro equipo | Patitas Care')

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="equipo-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow">
              <PawIcon className="h-4 w-4" />
              Nuestro equipo
            </p>
            <h1
              id="equipo-titulo"
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              Personas que cuidan con vocación y experiencia
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              En Patitas Care no atendemos casos: acompañamos familias. Detrás de cada consulta hay
              un equipo que escucha, se prepara y quiere lo mejor para tu mascota.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to="/cita" size="lg" className="shrink-0">
                Agendar cita
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <p className="flex max-w-xs items-start gap-2 text-sm font-medium leading-6 text-muted">
                <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Profesionales titulados y en formación continua
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rotate-2 rounded-2xl bg-accent/20 sm:-inset-3"
            />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
              <img
                src={images.team}
                alt="Gato atigrado descansando tranquilo cerca de una persona durante una visita a Patitas Care."
                className="aspect-[4/3] w-full object-cover"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="absolute -bottom-5 left-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              <HeartIcon className="h-4 w-4" />
              Cuidado con vocación
            </p>
          </div>
        </div>
      </Section>

      <Section className="py-14 sm:py-16 lg:py-20" aria-labelledby="especialistas">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <HeartIcon className="h-4 w-4" />
            Especialistas
          </p>
          <h2
            id="especialistas"
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Especialistas que escuchan primero
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Cada uno aporta su experiencia y su forma de acompañar. Lo que comparten es simple:
            empatía, rigor y amor por los animales.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </Section>

      <Section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-ink">
              ¿Quieres conocerlos en persona?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7">
              Agenda una cita y cuéntanos qué necesita tu mascota. Nos encargaremos de que se
              sienta tranquila desde que entra por la puerta.
            </p>
          </div>
          <Button to="/cita" className="mt-5 shrink-0 lg:mt-0">
            Agendar cita
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </Section>
    </>
  )
}
