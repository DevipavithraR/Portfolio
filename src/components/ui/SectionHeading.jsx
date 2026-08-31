import { motion } from 'framer-motion'
import theme from '../../theme/theme'

/**
 * Consistent section opener: numbered mono kicker + display title.
 * The title uses a masked line reveal — the scroll observer sits on the
 * unclipped wrapper (a fully-clipped child never intersects), and the
 * variant propagates down to the translated h2.
 * `title` may contain a <span className="text-gradient"> for the accent word.
 */
export default function SectionHeading({ index, kicker, title, className = '' }) {
  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: theme.motion.easings.outExpo }}
        className="mb-4 flex items-center gap-4"
      >
        <span className="font-mono text-xs tracking-[0.35em] text-accent">
          {String(index).padStart(2, '0')}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-primary to-transparent" />
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-text-low">
          {kicker}
        </span>
      </motion.div>

      <motion.div
        className="overflow-hidden"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.h2
          variants={{
            hidden: { y: '105%' },
            show: {
              y: 0,
              transition: { duration: 0.85, delay: 0.08, ease: theme.motion.easings.outExpo },
            },
          }}
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl"
        >
          {title}
        </motion.h2>
      </motion.div>
    </div>
  )
}
