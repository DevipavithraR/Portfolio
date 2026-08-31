import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import Magnetic from '../ui/Magnetic'
import { scrollToSection } from '../../lib/utils'
import { identity, marqueeSkills } from '../../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line bg-surface/70">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-gradient font-display text-sm font-bold text-white shadow-glow">
                {identity.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">{identity.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-low">
                  {identity.title}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-text-body">
              Designing, developing and deploying scalable web, mobile and AI-integrated systems —
              from first commit to production.
            </p>
          </div>

          {/* quick links */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-text-low">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {['about', 'experience', 'skills', 'work', 'contact'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className="text-sm capitalize text-text-body transition-colors hover:text-white"
                  >
                    {id === 'work' ? 'projects' : id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* socials */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-text-low">
              Elsewhere
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: identity.links.github, label: 'GitHub' },
                { icon: Linkedin, href: identity.links.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${identity.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <Magnetic key={label} strength={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-line text-text-body transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                </Magnetic>
              ))}
            </div>
            <p className="mt-5 font-mono text-[11px] leading-relaxed text-text-faint">
              {identity.email}
              <br />
              {identity.phone}
            </p>
          </div>

          {/* back to top */}
          <Magnetic strength={0.4}>
            <button
              onClick={() => scrollToSection('hero')}
              aria-label="Back to top"
              className="group grid h-12 w-12 place-items-center rounded-full border border-line transition-colors duration-300 hover:border-accent/60"
            >
              <ArrowUp size={18} className="text-text-body transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </button>
          </Magnetic>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] text-text-faint">
            © {year} {identity.name} — Designed &amp; built with React, Three.js and too much coffee.
          </p>
          <p className="font-mono text-[11px] text-text-faint">
            {marqueeSkills.slice(0, 4).join(' · ')} · Tenkasi, IN
          </p>
        </div>
      </div>
    </footer>
  )
}
