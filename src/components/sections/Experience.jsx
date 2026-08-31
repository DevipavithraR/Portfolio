import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { experience } from '../../data/content'

/**
 * Experience timeline — a scroll-driven gradient line grows behind
 * alternating role cards, each with hover-lit bullets and stack tags.
 */
export default function Experience() {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.72', 'end 0.65'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-accent/8 blur-[130px]" />

      <div className="container-x">
        <SectionHeading
          index="02"
          kicker="Experience"
          title={<>Where I&apos;ve <span className="text-gradient">shipped</span></>}
        />

        <div ref={trackRef} className="relative mt-20">
          {/* animated spine */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-white/8 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[19px] top-0 h-full w-px origin-top bg-brand-gradient shadow-glow md:left-1/2"
          />

          <div className="space-y-16">
            {experience.map((job, i) => (
              <TimelineRow key={job.company} job={job} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineRow({ job, index }) {
  const left = index % 2 === 0
  const Icon = Briefcase

  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-16">
      {/* node */}
      <span className="absolute left-[19px] top-2 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-primary/40 bg-ink text-primary shadow-glow md:left-1/2">
        <Icon size={16} />
      </span>

      {/* card */}
      <Reveal
        className={`pl-14 md:pl-0 ${left ? 'md:col-start-1 md:pr-4 md:text-right' : 'md:col-start-2 md:pl-4'}`}
      >
        <article
          className={`glow-card group relative rounded-3xl border border-line bg-surface-light/70 p-7 transition-colors duration-300 hover:border-primary/40 md:p-8 ${
            left ? 'md:ml-auto' : ''
          }`}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
            {job.period}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold text-white md:text-2xl">
            {job.role}
          </h3>
          <p className="mt-1 text-sm text-text-low">
            {job.company} · {job.place}
          </p>

          <ul className={`mt-5 space-y-3 ${left ? 'md:[direction:rtl] md:[&>li]:[direction:ltr]' : ''}`}>
            {job.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-text-body">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-accent" />
                {point}
              </li>
            ))}
          </ul>

          <div className={`mt-6 flex flex-wrap gap-2 ${left ? 'md:justify-end' : ''}`}>
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-text-low transition-colors duration-300 group-hover:border-primary/40 group-hover:text-text-high"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </Reveal>
    </div>
  )
}
