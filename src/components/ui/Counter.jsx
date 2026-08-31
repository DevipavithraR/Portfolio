import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import theme from '../../theme/theme'

/**
 * Animated number counter that starts when scrolled into view.
 * Accepts prefix/suffix and a formatter (e.g. 87 -> "87%").
 */
export default function Counter({ value, prefix = '', suffix = '', duration = 1.6, format }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    let raf
    const startedAt = performance.now()

    const tick = (now) => {
      const t = Math.min(1, (now - startedAt) / (duration * 1000))
      const eased = 1 - Math.pow(1 - t, 4)
      setDisplay(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  const shown = format ? format(display) : `${display}`

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}

export { theme }
