import { useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PanelLayout from './components/PanelLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './hooks/useAuth'
import Appointment from './pages/Appointment'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import Home from './pages/Home'
import Login from './pages/Login'
import Services from './pages/Services'
import Team from './pages/Team'
import TipDetail from './pages/TipDetail'
import Tips from './pages/Tips'
import Appointments from './pages/panel/Appointments'
import Dashboard from './pages/panel/Dashboard'
import Inventory from './pages/panel/Inventory'
import Patients from './pages/panel/Patients'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function PublicLayout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        <div key={pathname} className="animate-page-fade">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="servicios" element={<Services />} />
            <Route path="equipo" element={<Team />} />
            <Route path="consejos" element={<Tips />} />
            <Route path="consejos/:id" element={<TipDetail />} />
            <Route path="preguntas" element={<Faq />} />
            <Route path="cita" element={<Appointment />} />
            <Route path="contacto" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="panel" element={<PanelLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="citas" element={<Appointments />} />
              <Route path="pacientes" element={<Patients />} />
              <Route path="inventario" element={<Inventory />} />
              <Route path="*" element={<Navigate to="/panel" replace />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
