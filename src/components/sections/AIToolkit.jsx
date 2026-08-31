import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Bot, TerminalSquare, BadgeCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import TiltCard from '../ui/TiltCard'
import { aiToolkit } from '../../data/content'

/**
 * AI-assisted development showcase: agent cards + a self-typing
 * terminal that dramatizes the prompt → generate → verify loop.
 */
export default function AIToolkit() {
  return (
    <section id="ai" className="relative overflow-hidden py-28 md:py-36">
      {/* terminal glow */}
      <div className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="container-x">
        <SectionHeading
          index="04"
          kicker="AI Workflow"
          title={
            <>
              AI-assisted, <span className="text-gradient">human-verified</span>
            </>
          }
        />

        <Reveal className="mt-6 max-w-2xl">
          <p className="text-base leading-relaxed text-text-body md:text-lg">{aiToolkit.intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* agent cards */}
          <div className="lg:col-span-5">
            <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" stagger={0.07}>
              {aiToolkit.agents.map((agent) => (
                <RevealItem key={agent}>
                  <TiltCard maxTilt={6} className="h-full rounded-2xl border border-line bg-surface-light/70 p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-white shadow-glow">
                        <Bot size={16} />
                      </span>
                      <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
                    </div>
                    <h3 className="font-display text-[15px] font-semibold text-white">{agent}</h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-low">
                      AI coding agent
                    </p>
                  </TiltCard>
                </RevealItem>
              ))}

              {/* workflow tile fills the grid */}
              <RevealItem>
                <div className="h-full rounded-2xl border border-accent/25 bg-accent/5 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <BadgeCheck size={16} className="text-accent" />
                    <h3 className="font-display text-[15px] font-semibold text-white">Verification</h3>
                  </div>
                  <p className="text-[13px] leading-relaxed text-text-body">
                    Manual code verification &amp; review — every generated line is inspected before
                    it ships.
                  </p>
                </div>
              </RevealItem>
            </RevealGroup>

            {/* structured rows from resume */}
            <RevealGroup className="mt-6 space-y-3" stagger={0.08}>
              {aiToolkit.rows.map((row) => (
                <RevealItem key={row.label}>
                  <div className="rounded-2xl border border-line bg-surface-light/70 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                      {row.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-body">{row.value}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* typing terminal */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <Terminal />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Terminal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [lines, setLines] = useState([])
  const [current, setCurrent] = useState('')

  useEffect(() => {
    if (!inView) return undefined

    let lineIndex = 0
    let charIndex = 0
    let timer

    const step = () => {
      if (lineIndex >= aiToolkit.terminalLines.length) return

      const line = aiToolkit.terminalLines[lineIndex]

      if (charIndex <= line.text.length) {
        setCurrent(line.text.slice(0, charIndex))
        charIndex += 1
        timer = setTimeout(step, line.prompt ? 55 : 14)
      } else {
        setLines((prev) => [...prev, line])
        setCurrent('')
        lineIndex += 1
        charIndex = 0
        timer = setTimeout(step, line.prompt ? 500 : 210)
      }
    }

    timer = setTimeout(step, 500)
    return () => clearTimeout(timer)
  }, [inView])

  const done = lines.length >= aiToolkit.terminalLines.length

  return (
    <div
      ref={ref}
      className="glow-card overflow-hidden rounded-3xl border border-line bg-ink-800/90 shadow-card"
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 inline-flex items-center gap-2 font-mono text-[11px] text-text-low">
          <TerminalSquare size={13} />
          devi@arffy — agentic-workflow
        </span>
      </div>

      {/* body */}
      <div className="min-h-[380px] space-y-2 p-6 font-mono text-[13px] leading-relaxed md:min-h-[420px]">
        {lines.map((line, i) =>
          line.prompt ? (
            <p key={i} className="text-white">
              <span className="text-accent">❯</span> {line.text}
            </p>
          ) : (
            <p
              key={i}
              className={
                line.text.includes('devi]') || line.text.includes('passed')
                  ? 'text-emerald-400'
                  : line.text.includes('[claude-code]') || line.text.includes('[cursor]')
                    ? 'text-primary-soft'
                    : 'text-text-body'
              }
            >
              {line.text}
            </p>
          ),
        )}

        {/* typing line */}
        {!done && (
          <p className="text-white">
            <span className="text-accent">❯</span> {current}
            <span className="ml-0.5 inline-block h-4 w-2 animate-blink bg-accent align-middle" />
          </p>
        )}
      </div>
    </div>
  )
}
