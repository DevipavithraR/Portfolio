import Marquee from '../ui/Marquee'
import { marqueeSkills } from '../../data/content'

/** Dual-direction tech ticker bridging the hero and the story sections. */
export default function Ticker() {
  return (
    <section aria-label="Technology stack ticker" className="relative border-y border-line bg-surface/60 py-6">
      <div className="space-y-4">
        <Marquee items={marqueeSkills} />
        <Marquee items={[...marqueeSkills].reverse()} reverse />
      </div>
    </section>
  )
}
