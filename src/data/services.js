export const serviceCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'salud', label: 'Salud' },
  { id: 'estetica', label: 'Estética' },
  { id: 'urgencias', label: 'Urgencias' },
]

export const services = [
  {
    id: 'consulta-general',
    name: 'Consulta general',
    category: 'salud',
    description:
      'Una valoración completa para entender cómo está tu mascota, resolver tus dudas y definir juntos un plan de cuidado preventivo.',
    price: '$65.000',
    icon: 'stethoscope',
    featured: true,
    detail: 'Incluye revisión física completa y recomendaciones de cuidado.',
  },
  {
    id: 'vacunacion',
    name: 'Vacunación',
    category: 'salud',
    description:
      'Protección con un calendario adaptado a la edad, la salud y el estilo de vida de tu perro o gato, sin dosis innecesarias.',
    price: '$45.000',
    icon: 'syringe',
    featured: true,
    detail: 'Te entregamos el carné de vacunas y recordatorios de refuerzos.',
  },
  {
    id: 'cirugia',
    name: 'Cirugía',
    category: 'salud',
    description:
      'Procedimientos programados con equipo especializado, monitoreo constante y un acompañamiento cercano antes y después de la intervención.',
    price: '$350.000',
    icon: 'scissors',
    featured: false,
    detail: 'Valoración prequirúrgica y control postoperatorio incluidos.',
  },
  {
    id: 'peluqueria',
    name: 'Peluquería',
    category: 'estetica',
    description:
      'Baño, corte y cuidado del pelaje con productos suaves, pensados también para pieles sensibles y mascotas que se ponen nerviosas.',
    price: '$50.000',
    icon: 'sparkles',
    featured: false,
    detail: 'Atención con paciencia, sin sedantes y con secado por pasos.',
  },
  {
    id: 'urgencias',
    name: 'Urgencias 24 h',
    category: 'urgencias',
    description:
      'Atención inmediata los 365 días del año. Llámanos antes de venir y prepararemos el equipo necesario para recibir a tu mascota.',
    price: '$90.000',
    icon: 'heart-pulse',
    featured: true,
    detail: 'Médico veterinario disponible en todo momento, también festivos.',
  },
  {
    id: 'laboratorio',
    name: 'Laboratorio',
    category: 'salud',
    description:
      'Pruebas de sangre, orina y otros exámenes diagnósticos con procesamiento local para obtener resultados claros y oportunos.',
    price: '$80.000',
    icon: 'flask',
    featured: false,
    detail: 'Resultados explicados por tu veterinario, sin diagnósticos automáticos.',
  },
]

export const featuredServices = services.filter((service) => service.featured)

export const serviceOptions = services.map((service) => ({
  id: service.id,
  name: service.name,
}))
