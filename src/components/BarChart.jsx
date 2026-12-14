import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView'

const chartWidth = 480
const chartHeight = 260
const padding = { top: 28, right: 14, bottom: 40, left: 36 }

export default function BarChart({ data }) {
  const { ref, inView } = useInView({ threshold: 0.25 })
  const [animated, setAnimated] = useState(false)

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

  const maxValue = Math.max(...data.map((item) => item.value), 1)
  const upperBound = Math.max(10, Math.ceil(maxValue / 10) * 10)
  const plotWidth = chartWidth - padding.left - padding.right
  const plotHeight = chartHeight - padding.top - padding.bottom
  const baseline = padding.top + plotHeight
  const slotWidth = plotWidth / data.length
  const barWidth = Math.min(48, slotWidth * 0.48)
  const ticks = [0, upperBound / 2, upperBound]

  const summary = data.map((item) => `${item.label}: ${item.value} citas`).join('. ')

  return (
    <figure ref={ref} className="w-full">
      <figcaption className="sr-only">
        Gráfico de barras de citas por semana. {summary}.
      </figcaption>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Citas por semana. ${summary}`}
      >
        <title>Citas por semana</title>
        <desc>{summary}</desc>

        {ticks.map((tick) => {
          const y = baseline - (tick / upperBound) * plotHeight
          return (
            <g key={tick}>
              <line
                x1={padding.left}
                x2={chartWidth - padding.right}
                y1={y}
                y2={y}
                className="stroke-line"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? '0' : '4 6'}
              />
              <text
                x={padding.left - 9}
                y={y + 4}
                textAnchor="end"
                className="fill-muted font-sans text-[11px]"
              >
                {tick}
              </text>
            </g>
          )
        })}

        {data.map((item, index) => {
          const barHeight = (item.value / upperBound) * plotHeight
          const x = padding.left + slotWidth * index + (slotWidth - barWidth) / 2
          const y = baseline - barHeight

          return (
            <g key={item.label}>
              <g
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'bottom center',
                  transform: animated ? 'scaleY(1)' : 'scaleY(0)',
                  transition:
                    'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${index * 80}ms`,
                }}
              >
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(barHeight, 1)}
                  rx="7"
                  className={index === data.length - 1 ? 'fill-primary' : 'fill-primary/55'}
                >
                  <title>
                    {item.label}: {item.value} citas
                  </title>
                </rect>
              </g>
              <text
                x={x + barWidth / 2}
                y={y - 9}
                textAnchor="middle"
                className="fill-ink font-sans text-[11px] font-semibold"
                style={{
                  opacity: animated ? 1 : 0,
                  transition: 'opacity 300ms ease-out',
                  transitionDelay: `${index * 80 + 300}ms`,
                }}
              >
                {item.value}
              </text>
              <text
                x={x + barWidth / 2}
                y={baseline + 24}
                textAnchor="middle"
                className="fill-muted font-sans text-[11px]"
              >
                {item.label}
              </text>
            </g>
          )
        })}
      </svg>

      <ul className="sr-only">
        {data.map((item) => (
          <li key={item.label}>
            {item.label}: {item.value} citas
          </li>
        ))}
      </ul>
    </figure>
  )
}
