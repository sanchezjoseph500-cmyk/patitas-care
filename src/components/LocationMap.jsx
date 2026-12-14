import { MapPinIcon } from './icons'

export default function LocationMap() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <svg
        viewBox="0 0 800 600"
        className="aspect-[4/3] w-full"
        role="img"
        aria-labelledby="mapa-titulo mapa-descripcion"
      >
        <title id="mapa-titulo">Mapa ilustrado de la ubicación de Patitas Care</title>
        <desc id="mapa-descripcion">
          Mapa del barrio Alto Prado en Barranquilla. La clínica Patitas Care está sobre la Carrera
          53 con Calle 82, cerca del parque Alto Prado.
        </desc>

        <rect width="800" height="600" className="fill-teal-50" />

        <path
          d="M-20 470C120 430 230 500 355 455s235-92 465-30v200H-20Z"
          className="fill-teal-100/70"
        />
        <path
          d="M-20 520c150-40 230 5 350-30s260-70 490-10"
          fill="none"
          strokeWidth="14"
          className="stroke-teal-200/70"
        />

        <g className="stroke-surface" strokeWidth="24" strokeLinecap="round">
          <path d="M-20 150h850" />
          <path d="M-20 310h850" />
          <path d="M-20 450h850" />
          <path d="M130-20v650" />
          <path d="M340-20v650" />
          <path d="M560-20v650" />
          <path d="M710-20v650" />
        </g>

        <g className="stroke-line" strokeWidth="1.5" strokeDasharray="6 8">
          <path d="M-20 150h850" />
          <path d="M-20 310h850" />
          <path d="M-20 450h850" />
          <path d="M130-20v650" />
          <path d="M340-20v650" />
          <path d="M560-20v650" />
          <path d="M710-20v650" />
        </g>

        <g>
          <rect x="152" y="172" width="164" height="112" rx="10" className="fill-green-100" />
          <circle cx="210" cy="218" r="17" className="fill-green-200" />
          <circle cx="260" cy="245" r="11" className="fill-green-200" />
          <rect x="245" y="192" width="48" height="32" rx="5" className="fill-green-200/80" />
          <text x="234" y="305" textAnchor="middle" className="fill-green-700 font-sans text-[13px] font-medium">
            Parque Alto Prado
          </text>
        </g>

        <g>
          <rect x="590" y="330" width="90" height="94" rx="8" className="fill-amber-100" />
          <rect x="608" y="350" width="54" height="10" rx="3" className="fill-amber-200" />
          <rect x="608" y="370" width="42" height="10" rx="3" className="fill-amber-200" />
        </g>

        <g className="fill-muted font-sans text-[13px] font-medium">
          <text x="560" y="132">Calle 82</text>
          <text x="560" y="292">Calle 79B</text>
          <text x="24" y="300" transform="rotate(-90 24 300)">
            Carrera 53
          </text>
          <text x="374" y="132">Carrera 51B</text>
          <text x="144" y="555">Alto Prado</text>
        </g>

        <g>
          <path
            d="M482 318c-33 0-60 27-60 60 0 44 60 98 60 98s60-54 60-98c0-33-27-60-60-60Z"
            className="fill-primary"
          />
          <circle cx="482" cy="378" r="21" className="fill-surface" />
          <g className="fill-primary">
            <ellipse cx="475" cy="371" rx="3.5" ry="4.5" />
            <ellipse cx="482" cy="368" rx="3.5" ry="4.5" />
            <ellipse cx="489" cy="371" rx="3.5" ry="4.5" />
            <path d="M482 377c-5 0-9 4-9 8.5 0 3 2 5 5 5 1.5 0 2.7-.7 4-.7s2.5.7 4 .7c3 0 5-2 5-5 0-4.5-4-8.5-9-8.5Z" />
          </g>
        </g>

        <g>
          <rect x="396" y="510" width="172" height="44" rx="12" className="fill-surface" />
          <text x="482" y="528" textAnchor="middle" className="fill-ink font-sans text-[13px] font-semibold">
            Patitas Care
          </text>
          <text x="482" y="544" textAnchor="middle" className="fill-muted font-sans text-[11px]">
            Cra. 53 #82-105
          </text>
        </g>
      </svg>

      <figcaption className="flex items-start gap-3 border-t border-line px-5 py-4 text-sm text-muted">
        <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          <span className="font-medium text-ink">Referencia:</span> frente al parque Alto Prado,
          a pocos pasos de la Carrera 53. Hay parqueadero en la calle.
        </span>
      </figcaption>
    </figure>
  )
}
