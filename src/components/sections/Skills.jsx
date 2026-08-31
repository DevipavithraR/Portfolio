import { useEffect, useMemo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { LayoutTemplate, Server, Smartphone, Database, Compass, Move3d } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import { useIsMobile } from '../../hooks/useMediaQuery'
import { skillGroups } from '../../data/content'

const ICONS = {
  layout: LayoutTemplate,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  compass: Compass,
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-x">
        <SectionHeading
          index="03"
          kicker="Skills"
          title={<>A stack built for <span className="text-gradient">scale</span></>}
        />

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-2">
          <SkillSphere />
          <SphereHint />
        </div>

        {/* categorized skill bars */}
        <RevealGroup className="mt-24 grid gap-5 md:grid-cols-2 xl:grid-cols-3" stagger={0.08}>
          {skillGroups.map((group) => {
            const Icon = ICONS[group.icon]
            return (
              <RevealItem key={group.title}>
                <article className="glow-card h-full rounded-3xl border border-line bg-surface-light/70 p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary-soft">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                  </div>
                  <ul className="space-y-4">
                    {group.skills.map((skill) => (
                      <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                    ))}
                  </ul>
                </article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}

/** Skill row with an animated proficiency bar. */
function SkillBar({ name, level }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <li ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-[13px]">
        <span className="text-text-body">{name}</span>
        <span className="font-mono text-[11px] text-text-low">{level}%</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-white/10">
        <motion.span
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="block h-full rounded-full bg-brand-gradient"
        />
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/*  Interactive 3D tag sphere — CSS 3D transforms + rAF, drag to spin  */
/* ------------------------------------------------------------------ */
function SkillSphere() {
  const isMobile = useIsMobile()
  const RADIUS = isMobile ? 125 : 170

  // Fibonacci-distributed points on a sphere
  const tags = useMemo(() => {
    const all = skillGroups.flatMap((g) => g.skills.map((s) => s.name))
    const picked = all.filter((_, i) => i % 2 === 0).slice(0, 34)
    const N = picked.length
    return picked.map((name, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / N)
      const theta = Math.sqrt(N * Math.PI) * phi
      return {
        name,
        x: RADIUS * Math.cos(theta) * Math.sin(phi),
        y: RADIUS * Math.sin(theta) * Math.sin(phi),
        z: RADIUS * Math.cos(phi),
      }
    })
  }, [RADIUS])

  const containerRef = useRef(null)
  const rotation = useRef({ rx: -0.3, ry: 0.5 })
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  useEffect(() => {
    let raf
    const el = containerRef.current
    if (!el) return undefined

    const items = el.querySelectorAll('[data-skill-tag]')

    const tick = () => {
      const rot = rotation.current
      if (!dragging.current) rot.ry += 0.0032

      const cosRy = Math.cos(rot.ry)
      const sinRy = Math.sin(rot.ry)
      const cosRx = Math.cos(rot.rx)
      const sinRx = Math.sin(rot.rx)

      items.forEach((item, i) => {
        const { x, y, z } = tags[i]
        // rotate around Y, then X
        const x1 = x * cosRy + z * sinRy
        const z1 = -x * sinRy + z * cosRy
        const y1 = y * cosRx - z1 * sinRx
        const z2 = y * sinRx + z1 * cosRx

        const scale = (z2 + RADIUS * 2.2) / (RADIUS * 3.2)
        item.style.transform = `translate(-50%, -50%) translate3d(${x1}px, ${y1}px, 0) scale(${Math.max(0.5, scale)})`
        item.style.opacity = Math.max(0.14, Math.min(1, (z2 + RADIUS) / (RADIUS * 1.7)))
        item.style.zIndex = Math.round(z2 + RADIUS)
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [tags, RADIUS])

  const onPointerDown = (e) => {
    dragging.current = true
    last.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    rotation.current.ry += (e.clientX - last.current.x) * 0.006
    rotation.current.rx += (e.clientY - last.current.y) * 0.004
    last.current = { x: e.clientX, y: e.clientY }
  }
  const stopDrag = () => {
    dragging.current = false
  }

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[460px] cursor-grab select-none items-center justify-center active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerLeave={stopDrag}
      data-cursor="hover"
      aria-label="Interactive 3D sphere of skills — drag to rotate"
    >
      {/* glow core */}
      <div className="absolute h-[52%] w-[52%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(34,211,238,0.10)_48%,transparent_72%)] blur-xl" />

      <div ref={containerRef} className="relative h-0 w-0">
        {tags.map((tag) => (
          <span
            key={tag.name}
            data-skill-tag
            className="absolute left-0 top-0 whitespace-nowrap rounded-full border border-line bg-ink-700/85 px-3.5 py-1.5 font-mono text-[11px] text-text-body backdrop-blur-sm"
            style={{ transform: `translate(-50%, -50%) translate3d(${tag.x}px, ${tag.y}px, 0)` }}
          >
            {tag.name}
          </span>
        ))}
      </div>
    </div>
  )
}

function SphereHint() {
  return (
    <div>
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-text-low">
          Interactive — drag to rotate
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mt-5 font-display text-2xl leading-snug text-white md:text-3xl">
          One developer, <span className="text-gradient">full spectrum</span> — from pixel to
          pipeline.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-5 max-w-md text-base leading-relaxed text-text-body">
          Frontend engineering with React and Angular, backend services in Python, .NET and
          Node.js, Android apps in Kotlin and Flutter, and database design across MySQL and
          PostgreSQL — deployed through Docker with CI/CD pipelines.
        </p>
      </Reveal>
      <Reveal delay={0.22}>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs text-accent-soft">
          <Move3d size={14} />
          Drag the sphere
        </p>
      </Reveal>
    </div>
  )
}
