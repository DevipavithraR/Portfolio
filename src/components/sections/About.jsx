import { motion } from 'framer-motion'
import { Sparkles, ShieldCheck, Zap } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import ScrollFloatText from '../ui/ScrollFloatText'
import Counter from '../ui/Counter'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { about, heroStats } from '../../data/content'

const ICONS = {
  lead: Sparkles,
  proof: ShieldCheck,
  speed: Zap,
}

const BADGES = [
  {
    icon: 'lead',
    title: 'Independent delivery',
    text: 'Complex systems owned from concept to release, across diverse domains.',
  },
  {
    icon: 'proof',
    title: 'Clean architecture',
    text: 'Scalable design patterns, MVC, OOP and service-based structures.',
  },
  {
    icon: 'speed',
    title: 'AI-accelerated workflow',
    text: 'GenAI-assisted SDLC with prompt-driven, manually verified development.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      {/* ambient orb */}
      <div className="pointer-events-none absolute right-0 top-24 h-[380px] w-[380px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-x">
        <SectionHeading index="01" kicker="About" title={<>Engineering <span className="text-gradient">dependable systems</span>, end to end</>} />

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          {/* scroll-revealed narrative */}
          <div className="lg:col-span-8">
            <ScrollFloatText
              text={about.paragraphs[0]}
              className="font-display text-2xl leading-snug text-white md:text-[2.6rem] md:leading-[1.25]"
            />
            <ScrollFloatText
              text={about.paragraphs[1]}
              className="mt-8 max-w-2xl text-base leading-relaxed text-text-body md:text-lg"
            />
            <ScrollFloatText
              text={about.paragraphs[2]}
              className="mt-5 max-w-2xl text-base leading-relaxed text-text-body md:text-lg"
            />
            <ScrollFloatText
              text={about.paragraphs[3]}
              className="mt-5 max-w-2xl text-base leading-relaxed text-text-body md:text-lg"
            />

            {/* strengths */}
            <RevealGroup className="mt-12 flex flex-wrap gap-2.5" stagger={0.05}>
              {about.highlights.map((h) => (
                <RevealItem key={h}>
                  <span className="inline-block rounded-full border border-line bg-white/[0.03] px-4 py-2 text-[13px] text-text-body transition-colors duration-300 hover:border-accent/50 hover:text-white">
                    {h}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* stat rail */}
          <div className="lg:col-span-4">
            <div className="glass sticky top-28 rounded-3xl p-8">
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.3em] text-text-low">
                By the numbers
              </p>
              <ul className="space-y-7">
                {heroStats.map((stat) => (
                  <li key={stat.label} className="border-b border-line pb-7 last:border-0 last:pb-0">
                    <p className="font-display text-5xl font-bold text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-low">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* value cards */}
        <RevealGroup className="mt-20 grid gap-5 md:grid-cols-3" stagger={0.12}>
          {BADGES.map((b) => {
            const Icon = ICONS[b.icon]
            return (
              <RevealItem key={b.title}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glow-card group h-full rounded-3xl border border-line bg-surface-light/70 p-7"
                >
                  <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-low">{b.text}</p>
                </motion.article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
