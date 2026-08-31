import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, MapPin, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import Magnetic from '../ui/Magnetic'
import Reveal from '../ui/Reveal'
import { identity } from '../../data/content'

/** Contact — oversized kinetic CTA, direct channels, one-click copy. */
export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const headlineX = useTransform(scrollYProgress, [0, 1], [80, 0])
  const headlineX2 = useTransform(scrollYProgress, [0, 1], [-80, 0])

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden pt-28 md:pt-40">
      {/* ambient */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[460px] w-[720px] -translate-x-1/2 rounded-full bg-primary/12 blur-[150px]" />
      <div className="grid-bg mask-fade-b absolute inset-0 opacity-40" />

      <div className="container-x relative z-10 pb-24">
        <Reveal>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-accent">
            {identity.availability}
          </p>
        </Reveal>

        {/* kinetic headline */}
        <div className="mt-8 select-none text-center font-display font-bold leading-[0.95] tracking-tight">
          <motion.p
            style={{ x: headlineX }}
            className="text-[13vw] text-white md:text-[7.5rem]"
          >
            LET&apos;S BUILD
          </motion.p>
          <motion.p style={{ x: headlineX2 }} className="text-[13vw] md:text-[7.5rem]">
            <span className="text-stroke">SOMETHING</span>{' '}
            <span className="text-gradient">REAL</span>
          </motion.p>
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl text-center text-base leading-relaxed text-text-body">
            Full Stack Developer for web, mobile and AI-integrated systems — available for
            full-time roles and challenging product work. The fastest route is email.
          </p>
        </Reveal>

        {/* primary email CTA */}
        <Reveal delay={0.22}>
          <div className="mt-10 flex justify-center">
            <Magnetic strength={0.25}>
              <a
                href={`mailto:${identity.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-gradient px-8 py-4 font-display text-base font-semibold text-white shadow-button transition-shadow duration-300 hover:shadow-glow md:text-lg"
              >
                <Mail size={19} />
                {identity.email}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        {/* channel cards */}
        <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
          <CopyCard value={identity.email} label="Email" icon={Mail} href={`mailto:${identity.email}`} />
          <CopyCard value={identity.phone} label="Phone" icon={Phone} href={`tel:${identity.phone.replace(/\s/g, '')}`} />
          <div className="glass rounded-2xl p-5 text-left">
            <div className="flex items-center gap-2 text-text-low">
              <MapPin size={14} />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Location</span>
            </div>
            <p className="mt-3 break-words text-sm text-white">{identity.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CopyCard({ value, label, icon: Icon, href }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <div className="glass group relative rounded-2xl p-5 text-left">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-text-low">
          <Icon size={14} />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{label}</span>
        </span>
        <button
          onClick={copy}
          aria-label={`Copy ${label.toLowerCase()}`}
          className="text-text-low transition-colors hover:text-accent"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        </button>
      </div>
      <a
        href={href}
        className="mt-3 block break-words text-sm text-white transition-colors group-hover:text-accent-soft"
      >
        {value}
      </a>
    </div>
  )
}
