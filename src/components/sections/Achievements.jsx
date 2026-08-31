import { motion } from 'framer-motion'
import { Trophy, Award, Sparkle } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import { achievements } from '../../data/content'

export default function Achievements() {
  const [award, ...rest] = achievements

  return (
    <section id="achievements" className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-x">
        <SectionHeading
          index="06"
          kicker="Achievements"
          title={<>Recognition &amp; <span className="text-gradient">milestones</span></>}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* hero award card */}
          <Reveal className="lg:col-span-5">
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 240, damping: 18 }}
              className="glow-card relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-b from-primary/12 via-surface-light to-surface-light p-8"
            >
              {/* shine sweep */}
              <div className="pointer-events-none absolute inset-y-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/8 to-transparent" />

              <span className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                <Trophy size={26} />
              </span>

              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {award.year} · {award.org}
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
                {award.title}
              </h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-body">
                {award.detail}
              </p>

              <div className="mt-auto pt-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-soft">
                  <Sparkle size={12} />
                  First year of contribution
                </span>
              </div>
            </motion.article>
          </Reveal>

          {/* remaining achievements */}
          <RevealGroup className="space-y-5 lg:col-span-7" stagger={0.1}>
            {rest.map((item) => (
              <RevealItem key={item.title}>
                <article className="glow-card group flex gap-5 rounded-3xl border border-line bg-surface-light/70 p-6 transition-colors duration-300 hover:border-accent/35 md:p-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                    <Award size={19} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      {item.year && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-low">
                          {item.year}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-body">
                      {item.detail}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-text-faint">
                      {item.org}
                    </p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
