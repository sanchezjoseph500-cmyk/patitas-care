import Button from '../components/Button'
import Card from '../components/Card'
import Counter from '../components/Counter'
import Section from '../components/Section'
import ServiceCard from '../components/ServiceCard'
import usePageTitle from '../hooks/usePageTitle'
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  PawIcon,
  PhoneIcon,
  QuoteIcon,
  ShieldCheckIcon,
  StarIcon,
  StethoscopeIcon,
} from '../components/icons'
import { featuredServices } from '../data/services'
import {
  images,
  processSteps,
  reasons,
  siteInfo,
  stats,
  testimonials,
} from '../data/siteData'

const reasonIcons = {
  heart: HeartIcon,
  shield: ShieldCheckIcon,
  paw: PawIcon,
}

const processIcons = {
  calendar: CalendarIcon,
  stethoscope: StethoscopeIcon,
  heart: HeartIcon,
}

export default function Home() {
  usePageTitle('Patitas Care | Clínica veterinaria en Barranquilla')

  return (
    <>
      <Section
        reveal={false}
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-label="Presentación de Patitas Care"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <PawIcon
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 top-8 h-16 w-16 rotate-12 text-primary/[0.08] motion-safe:animate-float-slower sm:left-4 sm:h-24 sm:w-24"
          />
          <PawIcon
            aria-hidden="true"
            className="pointer-events-none absolute bottom-20 right-1/3 hidden h-20 w-20 -rotate-12 text-primary/[0.06] motion-safe:animate-float-slow sm:block"
          />

          <div className="relative animate-fade-up">
            <p className="eyebrow">
              <PawIcon className="h-4 w-4" />
              Clínica veterinaria en Barranquilla
            </p>

            <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              Cuidamos sus patitas, cuidamos a tu familia.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              En Patitas Care unimos medicina veterinaria de confianza con un trato cercano.
              Consultas, vacunas, cirugías y urgencias 24 horas para que tu perro o gato esté
              siempre en las mejores manos.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/cita" size="lg">
                Agendar cita
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button to="/servicios" variant="secondary" size="lg">
                Ver servicios
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-muted">
              <li className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4 shrink-0 text-primary" />
                Urgencias 24 h
              </li>
              <li className="flex items-center gap-2">
                <HeartIcon className="h-4 w-4 shrink-0 text-primary" />
                Más de 5.000 familias atendidas
              </li>
              <li className="flex items-center gap-2">
                <StarIcon className="h-4 w-4 shrink-0 text-accent" />
                4,9/5 en reseñas
              </li>
            </ul>
          </div>

          <div
            className="relative mx-auto w-full max-w-xl animate-fade-up lg:max-w-none"
            style={{ animationDelay: '120ms' }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-2 rotate-2 rounded-2xl bg-accent/25 sm:-inset-3"
            />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
              <img
                src={images.hero}
                alt="Perro de pelaje claro acompañado por una veterinaria durante una consulta en Patitas Care."
                className="aspect-video w-full object-cover"
                width="1200"
                height="675"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-md sm:left-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">Urgencias 24 h</span>
                <span className="block text-xs text-muted">Incluso festivos</span>
              </span>
            </div>

            <div className="absolute -right-2 -top-4 hidden rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink shadow-sm sm:block">
              Cuidado que se nota
            </div>
          </div>
        </div>
      </Section>

      <Section
        className="border-y border-line bg-surface py-8 sm:py-10"
        aria-label="Patitas Care en cifras"
      >
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="border-l border-line pl-4 first:border-l-0 first:pl-0 sm:pl-5 sm:first:pl-0"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-1 hidden text-xs leading-5 text-muted md:block">
                {stat.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-16 sm:py-20 lg:py-24" aria-labelledby="servicios-inicio">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <HeartIcon className="h-4 w-4" />
              Nuestros servicios
            </p>
            <h2
              id="servicios-inicio"
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Todo lo que necesitan, con la atención que merecen
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Desde una revisión de rutina hasta una urgencia inesperada. Elige el cuidado que tu
              mascota necesita hoy y nosotros nos encargamos del resto.
            </p>
          </div>
          <Button to="/servicios" variant="secondary" className="hidden shrink-0 md:inline-flex">
            Ver todos los servicios
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Button to="/servicios" variant="secondary" className="w-full sm:w-auto">
            Ver todos los servicios
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </Section>

      <Section
        className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24"
        aria-labelledby="por-que-elegirnos"
      >
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              <ShieldCheckIcon className="h-4 w-4" />
              Por qué elegirnos
            </p>
            <h2
              id="por-que-elegirnos"
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Un cuidado que se siente desde la primera visita
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Sabemos que tu mascota es parte de la familia. Por eso cuidamos cada detalle, desde
              cómo la recibimos hasta cómo te acompañamos después de la consulta.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl bg-primary p-6 text-white sm:p-8">
              <PawIcon aria-hidden="true" className="h-8 w-8 text-white/70" />
              <p className="mt-5 max-w-md font-display text-xl font-bold leading-snug text-white">
                La confianza se construye visita a visita, con respuestas claras y un trato
                sincero.
              </p>
              <p className="mt-3 text-sm leading-6 text-white/90">
                Equipo veterinario cerca de ti en Alto Prado, Barranquilla.
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-white">
                <MapPinIcon className="h-4 w-4" />
                {siteInfo.addressFull}
              </p>
            </div>
          </div>

          <ul className="space-y-4">
            {reasons.map((reason, index) => {
              const Icon = reasonIcons[reason.icon] ?? HeartIcon
              return (
                <li key={reason.title}>
                  <Card className="flex h-full gap-4 p-5 transition duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-md sm:gap-5 sm:p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-ink">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                          0{index + 1}
                        </span>
                        <span className="h-px flex-1 bg-line" aria-hidden="true" />
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">{reason.description}</p>
                    </span>
                  </Card>
                </li>
              )
            })}
          </ul>
        </div>
      </Section>

      <Section className="py-16 sm:py-20 lg:py-24" aria-labelledby="proceso-inicio">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <CheckCircleIcon className="h-4 w-4" />
            Así de fácil
          </p>
          <h2
            id="proceso-inicio"
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Tu visita, paso a paso
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Queremos que sepas qué esperar desde que reservas hasta que vuelves a casa con tu
            mascota. Sin prisas, sin sorpresas.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {processSteps.map((step) => {
            const Icon = processIcons[step.icon] ?? HeartIcon
            return (
              <li key={step.number} className="relative">
                <Card className="relative h-full overflow-hidden p-6 transition duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 top-0 font-display text-[5.5rem] font-extrabold leading-none text-primary/[0.06]"
                  >
                    {step.number}
                  </span>
                  <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="relative mt-5 text-xs font-semibold uppercase tracking-wider text-primary">
                    Paso {step.number}
                  </p>
                  <h3 className="relative mt-1 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-6 text-muted">
                    {step.description}
                  </p>
                </Card>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section
        className="border-y border-line bg-surface py-16 sm:py-20 lg:py-24"
        aria-labelledby="testimonios-inicio"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <StarIcon className="h-4 w-4" />
              Testimonios
            </p>
            <h2
              id="testimonios-inicio"
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Historias que nos alegran el día
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Familias que encontraron en Patitas Care un lugar donde sus mascotas se sienten
              cuidadas de verdad.
            </p>
          </div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted">
            <StarIcon className="h-4 w-4 text-accent" />
            <span className="font-medium text-ink">4,9/5</span> de valoración media
          </p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <Card
                as="figure"
                className="relative flex h-full flex-col p-6 transition duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md"
              >
                <QuoteIcon
                  aria-hidden="true"
                  className="absolute right-5 top-5 h-8 w-8 text-primary/10"
                />
                <div className="flex items-center gap-1">
                  <span className="sr-only">Calificación: 5 de 5 estrellas.</span>
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <StarIcon key={index} className="h-4 w-4 text-accent" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-7 text-muted">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary"
                  >
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{testimonial.name}</span>
                    <span className="mt-0.5 block text-xs text-muted">{testimonial.pet}</span>
                  </span>
                </figcaption>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-16 sm:py-20 lg:py-24" aria-labelledby="cta-final">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full border-[20px] border-white/10"
          />
          <PawIcon
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-7 right-24 hidden h-32 w-32 rotate-12 text-white/10 sm:block"
          />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-white/90">Agenda una visita</p>
              <h2
                id="cta-final"
                className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
              >
                Tu mascota merece sentirse en las mejores manos.
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/90 sm:text-base sm:leading-7">
                Reserva su próxima revisión y déjanos acompañarte con un cuidado cercano,
                profesional y sin prisas.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button to="/cita" variant="accent" size="lg">
                Agendar cita
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href={siteInfo.phoneHref} variant="inverse" size="lg">
                <PhoneIcon className="h-4 w-4" />
                Llamar ahora
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
