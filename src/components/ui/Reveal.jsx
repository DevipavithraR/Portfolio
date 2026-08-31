import { motion } from 'framer-motion'
import theme from '../../theme/theme'

/** Direction-aware scroll reveal wrapper. */
export default function Reveal({
  children,
  delay = 0,
  y = 36,
  once = true,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: theme.motion.durations.base, delay, ease: theme.motion.easings.outExpo }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Staggered children reveal — parent container. */
export function RevealGroup({ children, className = '', stagger = theme.motion.stagger.base, delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Child item for RevealGroup. */
export function RevealItem({ children, className = '', y = 28 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: theme.motion.durations.base, ease: theme.motion.easings.outExpo } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
