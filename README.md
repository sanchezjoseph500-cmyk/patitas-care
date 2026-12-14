# Patitas Care

Sitio web de varias páginas para una clínica veterinaria de perros y gatos. Está construido con React, Vite, Tailwind CSS y React Router, sin backend: los datos de ejemplo viven en `src/data/siteData.js`.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

El proyecto está listo para desplegarse en Vercel. El archivo `vercel.json` incluye la reescritura necesaria para que React Router funcione al recargar rutas como `/servicios`.

## Estructura

- `src/pages/`: Inicio, Servicios, Equipo y Agendar cita y contacto.
- `src/components/`: Navbar, Footer, Button, Card, ServiceCard, TeamCard, FormField e iconos.
- `src/data/siteData.js`: servicios, equipo, testimonios y datos de contacto.
- `tailwind.config.js`: tokens del sistema de diseño (colores y tipografías).
