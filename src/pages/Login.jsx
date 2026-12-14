import { useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import usePageTitle from '../hooks/usePageTitle'
import { demoCredentials, useAuth } from '../hooks/useAuth'
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  PawIcon,
  ShieldCheckIcon,
} from '../components/icons'

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const errorRef = useRef(null)
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  usePageTitle('Acceso al panel | Patitas Care')

  if (isAuthenticated) {
    return <Navigate to="/panel" replace />
  }

  const requestedPath =
    typeof location.state?.from === 'string' && location.state.from.startsWith('/panel')
      ? location.state.from
      : '/panel'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const email = values.email.trim()

    if (!email || !values.password) {
      setError('Escribe tu correo y contraseña para ingresar.')
      window.requestAnimationFrame(() => errorRef.current?.focus())
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('El correo electrónico no tiene un formato válido.')
      window.requestAnimationFrame(() => errorRef.current?.focus())
      return
    }

    const success = login(email, values.password)

    if (!success) {
      setError('El correo o la contraseña no coinciden. Revisa los datos e inténtalo de nuevo.')
      window.requestAnimationFrame(() => errorRef.current?.focus())
      return
    }

    navigate(requestedPath, { replace: true })
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-canvas via-canvas to-teal-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-line bg-surface shadow-sm lg:grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative hidden overflow-hidden bg-primary p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <PawIcon
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rotate-12 text-white/10"
            />
            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                <PawIcon className="h-6 w-6" />
              </span>
              <p className="mt-8 text-sm font-medium text-white/90">Panel de Patitas Care</p>
              <p className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white">
                Un lugar para cuidar cada detalle.
              </p>
              <p className="mt-4 text-sm leading-7 text-white/90">
                Gestiona citas, revisa la información de tus pacientes y mantén el inventario al
                día desde un solo lugar.
              </p>
            </div>

            <ul className="relative mt-10 space-y-3 border-t border-white/15 pt-6 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-white" />
                Agenda y estados de las citas
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-white" />
                Historias clínicas de los pacientes
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-white" />
                Alertas de inventario
              </li>
            </ul>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <Link
              to="/"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Volver al sitio
            </Link>

            <div className="mt-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                <LockIcon className="h-3.5 w-3.5" />
                Acceso del equipo
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink">
                Inicia sesión
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                Ingresa con tus credenciales para administrar la clínica.
              </p>
            </div>

            {error && (
              <div
                ref={errorRef}
                tabIndex={-1}
                role="alert"
                className="mt-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700 focus:outline-none"
              >
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
              <FormField
                id="email"
                label="Correo electrónico"
                type="email"
                required
                value={values.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="admin@patitascare.com"
                maxLength={120}
              />

              <div className="relative">
                <FormField
                  id="password"
                  label="Contraseña"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={values.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  placeholder="Tu contraseña"
                  maxLength={80}
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-2 top-[2.2rem] grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-canvas hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Entrar al panel
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-6 rounded-xl border border-line bg-canvas p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                <ShieldCheckIcon className="h-4 w-4 text-primary" />
                Credenciales de demostración
              </p>
              <dl className="mt-3 space-y-1.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <dt className="text-muted">Correo</dt>
                  <dd className="font-medium text-ink">{demoCredentials.email}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <dt className="text-muted">Contraseña</dt>
                  <dd className="font-medium text-ink">{demoCredentials.password}</dd>
                </div>
              </dl>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-muted">
              Acceso exclusivo para el equipo autorizado de Patitas Care.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
