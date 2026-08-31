import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import Magnetic from '../ui/Magnetic'
import { scrollToSection, cn } from '../../lib/utils'
import { sections, identity } from '../../data/content'

const NAV_IDS = ['about', 'experience', 'skills', 'work', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => scrollY.on('change', (v) => setScrolled(v > 40)), [scrollY])

  // Track the section in view for the active-link indicator
  useEffect(() => {
    const ids = ['hero', ...NAV_IDS]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Lock scroll behind the mobile overlay
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    // wait a tick so the overlay unlock doesn't fight Lenis
    setTimeout(() => scrollToSection(id), 60)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-[80] transition-all duration-500',
          scrolled
            ? 'border-b border-line bg-ink/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav className="container-x flex h-[72px] items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => go('hero')}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient font-display text-sm font-bold text-white shadow-glow transition-transform duration-300 group-hover:rotate-[8deg]">
              {identity.initials}
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-[0.3em] text-text-body transition-colors group-hover:text-white sm:block">
              {identity.name}
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {sections
              .filter((s) => NAV_IDS.includes(s.id))
              .map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => go(s.id)}
                    className={cn(
                      'group relative font-mono text-[13px] uppercase tracking-[0.18em] transition-colors duration-300',
                      active === s.id ? 'text-white' : 'text-text-low hover:text-text-high',
                    )}
                  >
                    {s.label}
                    <span
                      className={cn(
                        'absolute -bottom-1.5 left-0 h-px bg-brand-gradient transition-all duration-300',
                        active === s.id ? 'w-full' : 'w-0 group-hover:w-full',
                      )}
                    />
                  </button>
                </li>
              ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic>
              <button
                onClick={() => go('contact')}
                className="hidden rounded-full bg-brand-gradient px-5 py-2.5 font-display text-sm font-semibold text-white shadow-button transition-transform duration-300 hover:scale-[1.03] md:block"
              >
                Let&apos;s Talk
              </button>
            </Magnetic>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line lg:hidden"
            >
              <div className="space-y-1.5">
                <span
                  className={cn(
                    'block h-px w-5 bg-white transition-transform duration-300',
                    open && 'translate-y-[3.5px] rotate-45',
                  )}
                />
                <span
                  className={cn(
                    'block h-px w-5 bg-white transition-transform duration-300',
                    open && '-translate-y-[3.5px] -rotate-45',
                  )}
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(140% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-center bg-surface px-8 lg:hidden"
          >
            <ul className="space-y-2">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => go(s.id)}
                    className="flex items-baseline gap-4 py-1 font-display text-4xl font-bold text-white transition-colors hover:text-gradient"
                  >
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-12 space-y-1 font-mono text-xs text-text-low"
            >
              <p>{identity.email}</p>
              <p>{identity.phone}</p>
              <p>{identity.location}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
