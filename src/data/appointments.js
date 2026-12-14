export const appointmentStatuses = ['Pendiente', 'Confirmada', 'Atendida', 'Cancelada']

export const statusTones = {
  Pendiente: 'warning',
  Confirmada: 'success',
  Atendida: 'neutral',
  Cancelada: 'danger',
}

export const appointmentSlots = [
  { value: '08:00', label: '8:00 a. m.' },
  { value: '09:00', label: '9:00 a. m.' },
  { value: '10:00', label: '10:00 a. m.' },
  { value: '11:00', label: '11:00 a. m.' },
  { value: '14:00', label: '2:00 p. m.' },
  { value: '15:00', label: '3:00 p. m.' },
  { value: '16:00', label: '4:00 p. m.' },
  { value: '17:00', label: '5:00 p. m.' },
]

const pad = (number) => String(number).padStart(2, '0')

export function toISODate(date = new Date()) {
  const safeDate = new Date(date)
  safeDate.setHours(12, 0, 0, 0)
  return `${safeDate.getFullYear()}-${pad(safeDate.getMonth() + 1)}-${pad(safeDate.getDate())}`
}

export function addDays(days) {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function formatDateShort(value) {
  if (!value) return ''

  const date = new Date(`${value}T12:00:00`)
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function formatTime(value) {
  if (!value) return ''
  const [hour, minute] = value.split(':').map(Number)
  const period = hour >= 12 ? 'p. m.' : 'a. m.'
  const hour12 = hour % 12 || 12
  return `${hour12}:${pad(minute)} ${period}`
}

export const seedAppointments = [
  {
    id: 'cita-1001',
    ownerName: 'Mariana Gómez',
    phone: '300 812 4455',
    petName: 'Luna',
    species: 'Gato',
    service: 'Consulta general',
    date: addDays(0),
    time: '09:00',
    status: 'Confirmada',
    notes: 'Control de gastritis y revisión de apetito.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'cita-1002',
    ownerName: 'Andrés Salcedo',
    phone: '315 647 2031',
    petName: 'Bruno',
    species: 'Perro',
    service: 'Vacunación',
    date: addDays(0),
    time: '10:00',
    status: 'Pendiente',
    notes: 'Refuerzo anual de vacunas.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'cita-1003',
    ownerName: 'Paola Jiménez',
    phone: '301 228 9754',
    petName: 'Milo',
    species: 'Perro',
    service: 'Peluquería',
    date: addDays(0),
    time: '15:00',
    status: 'Confirmada',
    notes: 'Baño y corte higiénico. Es sensible al secador.',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'cita-1004',
    ownerName: 'Camilo Torres',
    phone: '304 395 1187',
    petName: 'Nala',
    species: 'Gato',
    service: 'Urgencias 24 h',
    date: addDays(1),
    time: '11:00',
    status: 'Pendiente',
    notes: 'Posible infección urinaria, viene remitida por su veterinario.',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'cita-1005',
    ownerName: 'Sofía Díaz',
    phone: '317 440 6690',
    petName: 'Rocky',
    species: 'Perro',
    service: 'Laboratorio',
    date: addDays(1),
    time: '09:00',
    status: 'Confirmada',
    notes: 'Perfil sanguíneo de control.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'cita-1006',
    ownerName: 'Jorge Restrepo',
    phone: '300 769 3412',
    petName: 'Canela',
    species: 'Perro',
    service: 'Consulta general',
    date: addDays(2),
    time: '14:00',
    status: 'Confirmada',
    notes: 'Revisión de alergia en la piel.',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'cita-1007',
    ownerName: 'Valentina Pineda',
    phone: '312 884 5273',
    petName: 'Simba',
    species: 'Gato',
    service: 'Vacunación',
    date: addDays(3),
    time: '16:00',
    status: 'Pendiente',
    notes: 'Primera dosis de refuerzo.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'cita-1008',
    ownerName: 'Daniela Orozco',
    phone: '305 223 7908',
    petName: 'Toby',
    species: 'Perro',
    service: 'Cirugía',
    date: addDays(4),
    time: '08:00',
    status: 'Confirmada',
    notes: 'Esterilización programada. Ayuno confirmado.',
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
  },
  {
    id: 'cita-1009',
    ownerName: 'Mauricio León',
    phone: '320 519 4432',
    petName: 'Mía',
    species: 'Gato',
    service: 'Consulta general',
    date: addDays(5),
    time: '10:00',
    status: 'Cancelada',
    notes: 'La familia reprogramará la cita.',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: 'cita-1010',
    ownerName: 'Laura Buitrago',
    phone: '311 672 0544',
    petName: 'Max',
    species: 'Perro',
    service: 'Peluquería',
    date: addDays(-1),
    time: '15:00',
    status: 'Atendida',
    notes: 'Baño medicado, sin complicaciones.',
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
  },
  {
    id: 'cita-1011',
    ownerName: 'Natalia Serrano',
    phone: '302 448 7761',
    petName: 'Kiara',
    species: 'Gato',
    service: 'Laboratorio',
    date: addDays(-2),
    time: '11:00',
    status: 'Atendida',
    notes: 'Resultados de función renal entregados.',
    createdAt: new Date(Date.now() - 86400000 * 9).toISOString(),
  },
  {
    id: 'cita-1012',
    ownerName: 'Sebastián De la Cruz',
    phone: '318 205 6639',
    petName: 'Tomás',
    species: 'Perro',
    service: 'Urgencias 24 h',
    date: addDays(-2),
    time: '20:00',
    status: 'Atendida',
    notes: 'Cuerpo extraño gastrointestinal. Evolución favorable.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
]
