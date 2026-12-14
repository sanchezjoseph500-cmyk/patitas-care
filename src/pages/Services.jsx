import { useState } from 'react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import Section from '../components/Section'
import ServiceCard from '../components/ServiceCard'
import usePageTitle from '../hooks/usePageTitle'
import { ArrowRightIcon, CheckIcon, ClockIcon, HeartIcon, PhoneIcon } from '../components/icons'
import { serviceCategories, services } from '../data/services'
import { images, siteInfo } from '../data/siteData'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('todos')
  usePageTitle('Servicios y precios | Patitas Care')

  const filteredServices =
    activeCategory === 'todos'
      ? services
      : services.filter((service) => service.category === activeCategory)

  return (
    <>
      <Section
        className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50"
        aria-labelledby="servicios-titulo"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow">
              <HeartIcon className="h-4 w-4" />
              Servicios veterinarios
            </p>
            <h1
              id="servicios-titulo"
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              Cuidados completos para cada etapa de su vida
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Desde la primera vacuna hasta una urgencia inesperada, estamos preparados para
              acompañarte con atención clara, precios transparentes y un trato que reconforta.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
                Perros y gatos
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
                Equipo profesional
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
                Seguimiento cercano
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/cita" size="lg">
                Agendar cita
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href={siteInfo.phoneHref} variant="secondary" size="lg">
                <PhoneIcon className="h-4 w-4" />
                Llamar a la clínica
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 -rotate-2 rounded-2xl bg-primary/10 sm:-inset-3"
            />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
              <img
                src={images.services}
                alt="Veterinaria con guantes administrando una vacuna a un perro mientras otra persona lo sostiene con cuidado."
                className="aspect-[4/3] w-full object-cover"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="absolute -bottom-5 right-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              <ClockIcon className="h-4 w-4" />
              Urgencias todos los días
            </p>
          </div>
        </div>
      </Section>

      <Section className="py-14 sm:py-16 lg:py-20" aria-labelledby="lista-servicios">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <CheckIcon className="h-4 w-4" />
            Servicios y precios
          </p>
          <h2
            id="lista-servicios"
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Encuentra el cuidado que necesita
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Todos nuestros servicios incluyen una valoración responsable y explicaciones claras.
            Filtra por categoría para encontrar lo que buscas.
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar servicios por categoría"
        >
          {serviceCategories.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-muted hover:border-primary/40 hover:bg-primary/5 hover:text-primary'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        <p className="mt-5 text-sm text-muted" aria-live="polite">
          {filteredServices.length}{' '}
          {filteredServices.length === 1 ? 'servicio disponible' : 'servicios disponibles'}
          {activeCategory !== 'todos' &&
            ` en ${
              serviceCategories.find((category) => category.id === activeCategory)?.label ??
              'esta categoría'
            }`}
          .
        </p>

        <div
          key={activeCategory}
          className="mt-6 grid animate-fade-up gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">
          Los precios son orientativos, se expresan en pesos colombianos y pueden variar según el
          caso. El presupuesto final se confirma después de valorar a tu mascota.
        </p>

        <Card className="mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <Badge tone="accent">Atención de urgencias</Badge>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">
              ¿Tu mascota necesita ayuda ahora?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Llámanos antes de venir y prepararemos todo para recibirla. Nuestro servicio de
              urgencias está disponible las 24 horas, también los festivos.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href={siteInfo.phoneHref}>
              <PhoneIcon className="h-4 w-4" />
              Llamar ahora
            </Button>
            <Button to="/contacto" variant="secondary">
              Cómo llegar
            </Button>
          </div>
        </Card>
      </Section>
    </>
  )
}
