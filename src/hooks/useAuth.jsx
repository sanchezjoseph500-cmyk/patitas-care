import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const SESSION_KEY = 'patitas-care-session'

export const demoCredentials = Object.freeze({
  email: 'admin@patitascare.com',
  password: 'Patitas2026',
})

const AuthContext = createContext(null)

function readSession() {
  if (typeof window === 'undefined') return null

  try {
    const stored = window.localStorage.getItem(SESSION_KEY)
    if (!stored) return null
    const session = JSON.parse(stored)
    return session?.email ? session : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)

  const login = useCallback((email, password) => {
    const cleanEmail = email.trim().toLowerCase()
    const isValid =
      cleanEmail === demoCredentials.email && password === demoCredentials.password

    if (!isValid) return false

    const newSession = {
      name: 'Alejandra Pineda',
      role: 'Administradora',
      email: demoCredentials.email,
      loginAt: new Date().toISOString(),
    }

    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(newSession))
    } catch {
      // La sesión sigue disponible en memoria si el navegador bloquea el almacenamiento.
    }

    setSession(newSession)
    return true
  }, [])

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_KEY)
    } catch {
      // No hay nada más que hacer si el almacenamiento no está disponible.
    }
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      login,
      logout,
    }),
    [login, logout, session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return context
}
