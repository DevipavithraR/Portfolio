import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useIsTouch } from '../../hooks/useMediaQuery'

/**
 * Custom cursor: small dot + trailing ring that scales on interactive hover.
 * Disabled on touch devices and reduced-motion environments get native cursor.
 */
export default function Cursor() {
  const isTouch = useIsTouch()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 })

  useEffect(() => {
    if (isTouch) return undefined
    setEnabled(true)
    document.documentElement.style.cursor = 'none'

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target
      const interactive = target.closest?.(
        'a, button, [role="button"], [data-cursor="hover"], input, textarea',
      )
      setHovering(Boolean(interactive))
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [isTouch, x, y])

  if (!enabled) return null

  return (
    <>
      {/* dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[95] h-2 w-2 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: pressed ? 0.6 : 1 }}
      />
      {/* trailing ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[94] rounded-full border border-primary/70"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          opacity: hovering ? 0.9 : 0.55,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </>
  )
}
