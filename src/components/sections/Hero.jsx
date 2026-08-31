import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileDown, MapPin } from 'lucide-react'
import HeroScene from '../three/HeroScene'
import Magnetic from '../ui/Magnetic'
import { scrollToSection } from '../../lib/utils'
import { useIsMobile } from '../../hooks/useMediaQuery'
import theme from '../../theme/theme'
import { identity } from '../../data/content'

const EASE = theme.motion.easings.outExpo

export default function Hero({ ready }) {
  const isMobile = useIsMobile()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -110])
  const metaY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const canvasOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [isMobile ? 0.5 : 1, 0.15],
  )
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const show = ready ? 'show' : 'hidden'

  return (
    <section id="hero" ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      {/* backdrop layers */}
      <div className="grid-bg mask-fade-b absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-primary/15 blur-[130px]" />
      <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />

      {/* 3D canvas */}
      <motion.div
        style={{ opacity: canvasOpacity }}
        className="absolute inset-0 md:left-auto md:w-[58%]"
      >
        {ready && <HeroScene compact={isMobile} />}
      </motion.div>

      {/* ghost word */}
      <motion.span
        style={{ opacity: fadeOut }}
        aria-hidden
        className="text-stroke-faint pointer-events-none absolute -bottom-4 left-0 select-none whitespace-nowrap font-display text-[24vw] font-bold leading-none"
      >
        PORTFOLIO
      </motion.span>

      <div className="container-x relative z-10 pt-28 pb-24">
        {/* kicker */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
          initial="hidden"
          animate={show}
          className="mb-7 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-text-body">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {identity.availability}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-text-low sm:block">
            Portfolio — 2025 / 26
          </span>
        </motion.div>

        {/* kinetic name */}
        <motion.h1
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } } }}
          initial="hidden"
          animate={show}
          style={{ y: titleY }}
          className="font-display font-bold leading-[0.98] tracking-tight"
        >
          <span className="block whitespace-nowrap text-[11.5vw] text-white md:text-[9.5rem]">
            {Array.from('DEVI').map((ch, i) => (
              <Letter key={`d${i}`}>{ch}</Letter>
            ))}
          </span>
          <span className="block whitespace-nowrap text-[11.5vw] md:text-[9.5rem]">
            {Array.from('PAVITHRA').map((ch, i) => (
              <Letter key={`p${i}`} gradient>
                {ch}
              </Letter>
            ))}
            <span className="text-white/90">
              <Letter>{'\u00A0'}</Letter>
              {Array.from('R.').map((ch, i) => (
                <Letter key={`r${i}`}>{ch}</Letter>
              ))}
            </span>
          </span>
        </motion.h1>

        {/* role + tagline */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 26 },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.55, ease: EASE } },
          }}
          initial="hidden"
          animate={show}
          style={{ y: metaY }}
          className="mt-8 max-w-xl"
        >
          <p className="font-display text-xl text-white md:text-2xl">
            {identity.title}
            <span className="mx-2 text-primary">/</span>
            <span className="text-text-body">{identity.tagline}</span>
          </p>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-text-low">
            <MapPin size={13} className="text-accent" />
            {identity.location}
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 26 },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.7, ease: EASE } },
          }}
          initial="hidden"
          animate={show}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <button
              onClick={() => scrollToSection('work')}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-display text-sm font-semibold text-white shadow-button transition-shadow duration-300 hover:shadow-glow"
            >
              View My Work
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href="/Devi_Pavithra_R_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors duration-300 hover:border-primary/60 hover:bg-primary/10"
            >
              Download Résumé
              <FileDown size={17} className="text-accent transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* bottom meta bar */}
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 1, delay: 1 } },
        }}
        initial="hidden"
        animate={show}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-line/70"
      >
        <div className="container-x flex h-14 items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-text-low">
          <button
            onClick={() => scrollToSection('about')}
            className="group flex items-center gap-3 transition-colors hover:text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-colors group-hover:border-accent/60">
              <ArrowDown size={13} className="animate-bounce" />
            </span>
            Scroll to explore
          </button>
          <span className="hidden md:block">Currently — Full Stack Developer @ Arffy Technologies</span>
          <span className="hidden sm:block">EST. 2024 · First code shipped</span>
        </div>
      </motion.div>
    </section>
  )
}

function Letter({ children, gradient = false }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        variants={{
          hidden: { y: '110%', rotate: 4 },
          show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } },
        }}
        className={`inline-block will-change-transform ${gradient ? 'text-gradient' : ''}`}
      >
        {children}
      </motion.span>
    </span>
  )
}
