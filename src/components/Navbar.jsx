import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from './Button'
import { ArrowRightIcon, CloseIcon, LockIcon, MenuIcon, PawIcon } from './icons'
import { navigation } from '../data/siteData'

function desktopLinkClass({ isActive }) {
  return [
    'flex min-h-11 items-center rounded-xl px-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-primary/5 text-primary'
      : 'text-muted hover:bg-primary/5 hover:text-primary',
  ].join(' ')
}

function mobileLinkClass({ isActive }) {
  return [
    'flex min-h-12 items-center rounded-xl px-4 text-base font-medium transition-colors',
    isActive ? 'bg-primary/5 text-primary' : 'text-ink hover:bg-primary/5',
  ].join(' ')
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3 rounded-xl"
          aria-label="Patitas Care, ir al inicio"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-white sm:h-11 sm:w-11">
            <PawIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-extrabold text-ink sm:text-xl">
              Patitas Care
            </span>
            <span className="hidden text-xs font-medium text-muted sm:block">
              Clínica veterinaria
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navegación principal">
          {navigation.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={desktopLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/cita" className="ml-2 shrink-0">
            Agendar cita
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-muted/30 bg-surface text-ink transition-colors hover:bg-primary/5 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          <span className="sr-only">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
      </div>

      <div
        id="menu-movil"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`overflow-hidden border-t border-line bg-surface transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? 'max-h-[38rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Navegación móvil" className="container-page py-4">
          <ul className="space-y-1">
            {navigation.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-line pt-4">
            <Button to="/cita" className="w-full" onClick={() => setMenuOpen(false)}>
              Agendar cita
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-primary"
            >
              <LockIcon className="h-4 w-4" />
              Acceso al panel
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
