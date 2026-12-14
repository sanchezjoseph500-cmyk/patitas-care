export const images = {
  hero: 'https://images.unsplash.com/photo-1642513730712-2ccba1dbef1e?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  services:
    'https://images.unsplash.com/photo-1770836037275-38b44e4b101f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  team: 'https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
}

export const siteInfo = {
  name: 'Patitas Care',
  tagline: 'Clínica veterinaria para perros y gatos',
  phone: '+57 305 482 1960',
  phoneHref: 'tel:+573054821960',
  email: 'hola@patitascare.com',
  emailHref: 'mailto:hola@patitascare.com',
  address: 'Carrera 53 #82-105, Local 2, Barrio Alto Prado',
  city: 'Barranquilla, Atlántico',
  addressFull: 'Carrera 53 #82-105, Local 2, Alto Prado, Barranquilla',
  emergency: 'Urgencias veterinarias 24 horas, todos los días del año',
  hours: [
    { days: 'Lunes a viernes', time: '7:00 a. m. – 7:00 p. m.' },
    { days: 'Sábado', time: '8:00 a. m. – 5:00 p. m.' },
    { days: 'Domingo y festivos', time: 'Solo urgencias 24 h' },
  ],
  scheduleNote: 'Atención de urgencias las 24 horas, con o sin cita previa.',
}

export const navigation = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/equipo', label: 'Equipo' },
  { to: '/consejos', label: 'Consejos' },
  { to: '/preguntas', label: 'Preguntas' },
  { to: '/contacto', label: 'Contacto' },
]

export const stats = [
  {
    value: 5000,
    prefix: '+',
    suffix: '',
    label: 'Pacientes atendidos',
    description: 'Familias que nos han confiado su cuidado',
  },
  {
    value: 12,
    prefix: '',
    suffix: '',
    label: 'Años de experiencia',
    description: 'Aprendiendo y cuidando en Barranquilla',
  },
  {
    value: 3,
    prefix: '',
    suffix: '',
    label: 'Veterinarios especializados',
    description: 'Un equipo cercano y en formación continua',
  },
  {
    value: 24,
    prefix: '',
    suffix: 'h',
    label: 'Atención de urgencias',
    description: 'Todos los días del año, también festivos',
  },
]

export const reasons = [
  {
    title: 'Un equipo que escucha primero',
    description:
      'Antes de diagnosticar, escuchamos. Te hacemos preguntas con calma, respetamos el ritmo de tu mascota y te explicamos todo con palabras sencillas.',
    icon: 'heart',
  },
  {
    title: 'Medicina con experiencia y rigor',
    description:
      'Protocolos actualizados, laboratorio propio y profesionales en formación continua para tomar decisiones precisas y responsables.',
    icon: 'shield',
  },
  {
    title: 'Seguimiento que no termina en la consulta',
    description:
      'Te acompañamos después de la visita con indicaciones claras y un canal directo para resolver dudas sobre la recuperación o el tratamiento.',
    icon: 'paw',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Agenda',
    description:
      'Elige el servicio, la fecha y la hora que mejor te funcionen. También puedes llamarnos si prefieres atención de urgencias.',
    icon: 'calendar',
  },
  {
    number: '02',
    title: 'Atención',
    description:
      'Recibimos a tu mascota con calma, revisamos su historia clínica y te explicamos cada hallazgo antes de decidir el tratamiento.',
    icon: 'stethoscope',
  },
  {
    number: '03',
    title: 'Seguimiento',
    description:
      'Salimos de la consulta contigo: te enviamos las indicaciones, programamos controles y estamos pendientes de su evolución.',
    icon: 'heart',
  },
]

export const testimonials = [
  {
    quote:
      'Luna llega a la consulta tranquila, algo que con otros veterinarios no lográbamos. La Dra. Camila se toma el tiempo de explicarnos todo y siempre responde cuando tenemos dudas.',
    name: 'Valentina Pineda',
    pet: 'Mamá de Luna · Gata',
    initials: 'VP',
    rating: 5,
  },
  {
    quote:
      'Atendieron a Bruno de urgencia un domingo por la noche. En menos de una hora ya estaba estable y nos acompañaron hasta que supimos cómo manejar su recuperación en casa.',
    name: 'Jorge Restrepo',
    pet: 'Papá de Bruno · Perro',
    initials: 'JR',
    rating: 5,
  },
  {
    quote:
      'Me encanta que no te apuran. Revisaron a Milo a fondo, me mostraron el laboratorio y me dieron un plan de alimentación que sí pudimos seguir. Se nota que aman lo que hacen.',
    name: 'Karina Orozco',
    pet: 'Mamá de Milo · Perro',
    initials: 'KO',
    rating: 5,
  },
]
