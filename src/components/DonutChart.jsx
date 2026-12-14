import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView'

const strokeClasses = ['stroke-chart-1', 'stroke-chart-2', 'stroke-chart-3', 'stroke-chart-4']
const backgroundClasses = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4']

const formatter = new Intl.NumberFormat('es-CO')

export default function DonutChart({ data }) {
  const { ref, inView } = useInView({ threshold: 0.25 })
  const [animated, setAnimated] = useState(false)
  const total = data.reduce((sum, item) => sum + item.value, 0)

  useEffect(() => {
    if (!inView) return undefined

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setAnimated(true)
      return undefined
    }

    const timer = window.setTimeout(() => setAnimated(true), 100)
    return () => window.clearTimeout(timer)
  }, [inView])

  let cumulative = 0
  const segments = data.map((item, index) => {
    const percent = total > 0 ? (item.value / total) * 100 : 0
    const segment = {
      ...item,
      index,
      percent,
      offset: cumulative,
    }
    cumulative += percent
    return segment
  })

  return (
    <figure ref={ref}>
      <figcaption className="sr-only">
        Gráfico de dona con los servicios más usados.{' '}
        {segments
          .map((item) => `${item.label}: ${item.value} atenciones (${Math.round(item.percent)} %)`)
          .join('. ')}
        . Total: {total} atenciones.
      </figcaption>

      <div className="relative mx-auto aspect-square w-full max-w-[13.5rem]">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Distribución de servicios. Total ${total} atenciones.`}
        >
          <title>Servicios más usados</title>
          <circle
            cx="100"
            cy="100"
            r="72"
            fill="none"
            strokeWidth="22"
            className="stroke-line"
          />
          {segments.map((segment) => (
            <circle
              key={segment.label}
              cx="100"
              cy="100"
              r="72"
              fill="none"
              pathLength="100"
              strokeWidth="22"
              strokeLinecap="butt"
              strokeDasharray={
                animated ? `${Math.max(segment.percent - 1.2, 0)} 100` : '0 100'
              }
              strokeDashoffset={-segment.offset}
              className={strokeClasses[segment.index % strokeClasses.length]}
              style={{
                transition: 'stroke-dasharray 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: `${segment.index * 130}ms`,
              }}
            >
              <title>
                {segment.label}: {segment.value} atenciones
              </title>
            </circle>
          ))}
        </svg>

        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <span className="font-display text-3xl font-extrabold tracking-tight text-ink">
            {formatter.format(total)}
          </span>
          <span className="mt-0.5 text-xs font-medium text-muted">atenciones</span>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2.5 text-muted">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${backgroundClasses[segment.index % backgroundClasses.length]}`}
              />
              <span className="truncate">{segment.label}</span>
            </span>
            <span className="shrink-0 font-medium text-ink">
              {Math.round(segment.percent)} %
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
