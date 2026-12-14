import { Link } from 'react-router-dom'
import { navigation, siteInfo } from '../data/siteData'
import {
  ClockIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  PawIcon,
  PhoneIcon,
} from './icons'

const helpLinks = [
  { to: '/cita', label: 'Agendar una cita' },
  { to: '/preguntas', label: 'Preguntas frecuentes' },
  { to: '/contacto', label: 'Contacto y ubicación' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.1fr] lg:gap-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-xl"
              aria-label="Patitas Care, ir al inicio"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white">
                <PawIcon className="h-6 w-6" />
              </span>
              <span className="font-display text-xl font-extrabold text-ink">Patitas Care</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Medicina veterinaria cercana para perros y gatos. Cuidamos a tu mascota con
              atención clara, profesional y mucho cariño.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-xs font-medium text-ink">
              <ClockIcon className="h-4 w-4" />
              Urgencias 24 h, todos los días
            </p>
          </div>

          <nav aria-labelledby="footer-explora">
            <h2
              id="footer-explora"
              className="font-display text-sm font-bold uppercase tracking-wider text-ink"
            >
              Explora
            </h2>
            <ul className="mt-4 space-y-0.5">
              {navigation.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-10 items-center rounded-lg text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-ayuda">
            <h2
              id="footer-ayuda"
              className="font-display text-sm font-bold uppercase tracking-wider text-ink"
            >
              Te ayudamos
            </h2>
            <ul className="mt-4 space-y-0.5">
              {helpLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-10 items-center rounded-lg text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/login"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-muted transition-colors hover:text-primary"
                >
                  <LockIcon className="h-4 w-4" />
                  Acceso al panel
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              Visítanos
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-muted">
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
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href={siteInfo.emailHref}
                  className="rounded-sm underline-offset-4 hover:text-primary hover:underline"
                >
                  {siteInfo.email}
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
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Patitas Care. Todos los derechos reservados.</p>
          <p>Cuidado cercano para perros y gatos · Barranquilla, Colombia</p>
        </div>
      </div>
    </footer>
  )
}
