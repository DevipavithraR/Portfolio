import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import theme from '../../theme/theme'

const WORDS = ['DEVI', 'PAVITHRA', 'R']

/**
 * Preloader: kinetic wordmark reveal + progress rail.
 * Calls onComplete when the counter finishes and the exit plays.
 */
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const started = performance.now()
    const DURATION = 2000
    let raf

    const tick = (now) => {
      const t = Math.min(1, (now - started) / DURATION)
      // ease-out so it feels weighty at the end
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onComplete, 420)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: theme.motion.easings.inOut }}
    >
      {/* corner meta */}
      <div className="absolute left-6 top-6 font-mono text-[11px] uppercase tracking-[0.3em] text-text-low">
        Portfolio — 2025
      </div>
      <div className="absolute right-6 top-6 font-mono text-[11px] uppercase tracking-[0.3em] text-text-low">
        Full Stack · AI Systems
      </div>

      {/* kinetic wordmark */}
      <div className="overflow-hidden">
        {WORDS.map((word, i) => (
          <div key={word} className="overflow-hidden py-1">
            <motion.div
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.12 * i, duration: 0.85, ease: theme.motion.easings.outExpo }}
              className={`text-center font-display text-[13vw] font-bold leading-[0.95] tracking-tight md:text-[9vw] ${
                i === 1 ? 'text-gradient' : 'text-white'
              }`}
            >
              {word}
            </motion.div>
          </div>
        ))}
      </div>

      {/* progress rail */}
      <div className="mt-10 w-64 md:w-80">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-text-low">
          <span className="uppercase tracking-[0.25em]">Loading</span>
          <span className="text-accent">{progress}%</span>
        </div>
        <div className="h-px w-full bg-white/10">
          <motion.div
            className="h-px bg-brand-gradient"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
