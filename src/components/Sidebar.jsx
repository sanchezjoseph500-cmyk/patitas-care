import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  CalendarIcon,
  ClipboardIcon,
  CloseIcon,
  HeartPulseIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  PackageIcon,
  PawIcon,
  PhoneIcon,
  UsersIcon,
} from './icons'

const links = [
  { to: '/panel', label: 'Resumen', icon: LayoutDashboardIcon, end: true },
  { to: '/panel/citas', label: 'Citas', icon: CalendarIcon },
  { to: '/panel/pacientes', label: 'Pacientes', icon: UsersIcon },
  { to: '/panel/inventario', label: 'Inventario', icon: PackageIcon },
]

function navLinkClass({ isActive }) {
  return [
    'group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors',
    'focus-visible:ring-white focus-visible:ring-offset-sidebar',
    isActive
      ? 'bg-white/10 text-white'
      : 'text-white/70 hover:bg-white/5 hover:text-white',
  ].join(' ')
}

export default function Sidebar({ open, onClose, onLogout }) {
  const { session } = useAuth()
  const initials =
    session?.name
      ?.split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join('') || 'AP'

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar menú lateral"
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        id="panel-sidebar"
        aria-label="Navegación del panel"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[86vw] flex-col bg-sidebar text-white shadow-xl transition-[transform,visibility] duration-300 ease-out lg:visible lg:translate-x-0 ${
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5">
          <NavLink
            to="/panel"
            onClick={onClose}
            className="flex min-h-11 items-center gap-3 rounded-xl focus-visible:ring-white focus-visible:ring-offset-sidebar"
            aria-label="Patitas Care, ir al resumen"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
              <PawIcon className="h-5 w-5 text-white" />
            </span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-white">
                Patitas Care
              </span>
              <span className="block text-xs text-white/60">Panel administrativo</span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-white focus-visible:ring-offset-sidebar lg:hidden"
          >
            <CloseIcon className="h-5 w-5" />
            <span className="sr-only">Cerrar menú</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
            Gestión
          </p>
          <nav className="mt-3" aria-label="Secciones del panel">
            <ul className="space-y-1.5">
              {links.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onClick={onClose}
                      className={navLinkClass}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span>{link.label}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-ink">
              <HeartPulseIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-display text-sm font-bold text-white">Urgencias 24 h</p>
            <p className="mt-1 text-xs leading-5 text-white/60">
              Atención todos los días del año.
            </p>
            <a
              href="tel:+573054821960"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg text-xs font-medium text-white underline-offset-4 hover:underline focus-visible:ring-white focus-visible:ring-offset-sidebar"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              +57 305 482 1960
            </a>
          </div>
        </div>

        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 font-display text-sm font-bold text-white">
              {initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-white">
                {session?.name ?? 'Administradora'}
              </span>
              <span className="block truncate text-xs text-white/60">
                {session?.role ?? 'Administración'}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="mt-2 flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-white focus-visible:ring-offset-sidebar"
          >
            <LogOutIcon className="h-5 w-5 shrink-0" />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  )
}
