import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView'

const formatter = new Intl.NumberFormat('es-CO')

export default function Counter({ value, prefix = '', suffix = '', duration = 1600 }) {
  const { ref, inView } = useInView({ threshold: 0.4 })
  const [display, setDisplay] = useState(0)
  const finalValue = formatter.format(value)

  useEffect(() => {
    if (!inView) return undefined

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setDisplay(value)
      return undefined
    }

    let frame = 0
    const start = performance.now()

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    frame = window.requestAnimationFrame(tick)

    return () => window.cancelAnimationFrame(frame)
  }, [duration, inView, value])

  return (
    <span ref={ref} className="tabular-nums" aria-label={`${prefix}${finalValue}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {formatter.format(display)}
        {suffix}
      </span>
    </span>
  )
}
