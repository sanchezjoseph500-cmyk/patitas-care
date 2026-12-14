import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Sidebar from './Sidebar'
import { LogOutIcon, MenuIcon } from './icons'

const sectionTitles = {
  '/panel': 'Resumen',
  '/panel/citas': 'Citas',
  '/panel/pacientes': 'Pacientes',
  '/panel/inventario': 'Inventario',
}

export default function PanelLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { logout, session } = useAuth()

  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!sidebarOpen) return undefined

    const previousOverflow = document.body.style.overflow

    if (window.matchMedia?.('(max-width: 1023px)').matches) {
      document.body.style.overflow = 'hidden'
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sidebarOpen])

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const sectionTitle = sectionTitles[pathname] ?? 'Panel'

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#panel-main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={sidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={sidebarOpen}
                aria-controls="panel-sidebar"
                onClick={() => setSidebarOpen((current) => !current)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-ink transition-colors hover:bg-canvas lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>

              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">Panel administrativo</p>
                <p className="truncate font-display text-lg font-extrabold leading-tight text-ink">
                  {sectionTitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-3 sm:flex">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 font-display text-xs font-bold text-primary">
                  AP
                </span>
                <span className="max-w-40 truncate text-sm font-medium text-ink">
                  {session?.name ?? 'Alejandra Pineda'}
                </span>
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <LogOutIcon className="h-4 w-4" />
                <span className="hidden md:inline">Cerrar sesión</span>
                <span className="sr-only md:hidden">Cerrar sesión</span>
              </button>
            </div>
          </div>
        </header>

        <main id="panel-main" tabIndex={-1} className="px-4 py-6 focus:outline-none sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <div key={pathname} className="mx-auto max-w-6xl animate-page-fade">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
