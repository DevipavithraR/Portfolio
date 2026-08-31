import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import ProjectArt from '../ui/ProjectArt'
import { projects } from '../../data/content'
import { cn } from '../../lib/utils'

/**
 * Featured work — alternating editorial rows with parallax artwork,
 * tilt hover, and scroll-linked image translation for depth.
 */
export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          kicker="Selected Work"
          title={
            <>
              Projects with <span className="text-gradient">production weight</span>
            </>
          }
        />

        <div className="mt-20 space-y-24 md:space-y-32">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const flipped = index % 2 === 1
  const accentText = project.accent === 'accent' ? 'text-accent' : 'text-primary-soft'

  return (
    <article
      ref={ref}
      className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
    >
      {/* artwork */}
      <Reveal className={cn('lg:col-span-7', flipped && 'lg:order-2')}>
        <motion.div style={{ y: artY }} className="relative">
          <div className="glow-card relative overflow-hidden rounded-3xl border border-line shadow-card transition-transform duration-500 will-change-transform hover:-translate-y-1.5">
            <div className="relative aspect-[4/3]">
              <ProjectArt type={project.art} accent={project.accent} seed={index} />
            </div>

            {/* index chip */}
            <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur-sm">
              {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>

            {/* hover veil */}
            <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35">
              <span className="grid h-16 w-16 scale-50 place-items-center rounded-full bg-brand-gradient text-white opacity-0 shadow-glow transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <ArrowUpRight size={24} />
              </span>
            </div>
          </div>
        </motion.div>
      </Reveal>

      {/* copy */}
      <div className={cn('lg:col-span-5', flipped && 'lg:order-1')}>
        <Reveal delay={0.1}>
          <p className={cn('font-mono text-[11px] uppercase tracking-[0.28em]', accentText)}>
            {project.category}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-gradient md:text-[2rem]">
            {project.title}
          </h3>
        </Reveal>
        <Reveal delay={0.22}>
          <p className="mt-4 text-[15px] leading-relaxed text-text-body">{project.blurb}</p>
        </Reveal>
        <Reveal delay={0.28}>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-text-low transition-colors duration-300 hover:border-accent/50 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  )
}
