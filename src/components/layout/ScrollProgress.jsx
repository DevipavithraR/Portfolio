import { motion, useScroll, useSpring } from 'framer-motion'

/** Fixed top progress bar reflecting overall page scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-[2.5px] origin-left bg-brand-gradient"
    />
  )
}
