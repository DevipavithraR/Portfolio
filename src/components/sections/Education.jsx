import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import Counter from '../ui/Counter'
import { education } from '../../data/content'

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="07"
          kicker="Education"
          title={<>Foundations in <span className="text-gradient">computer science</span></>}
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.12}>
          {education.map((edu, i) => (
            <RevealItem key={edu.degree}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                className="glow-card relative h-full overflow-hidden rounded-3xl border border-line bg-surface-light/70 p-8"
              >
                {/* watermark icon */}
                <GraduationCap
                  size={120}
                  className="pointer-events-none absolute -right-4 -top-4 text-white/[0.04]"
                />

                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                  <BookOpen size={19} />
                </span>

                <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                  {edu.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-white md:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-body">{edu.school}</p>

                {/* score bar */}
                <div className="mt-7">
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-low">
                      Score
                    </span>
                    <span className="font-display text-2xl font-bold text-white">
                      <Counter value={edu.progress} suffix="%" />
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${edu.progress}%` }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-brand-gradient"
                    />
                  </div>
                </div>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
