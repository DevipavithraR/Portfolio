import { cn } from '../../lib/utils'

/**
 * Infinite two-row opposing marquee of skill chips.
 * Pure CSS animation (tailwind config) with mask fade at the edges.
 */
export default function Marquee({ items, reverse = false, className = '' }) {
  const row = [...items, ...items]

  return (
    <div className={cn('mask-fade-x overflow-hidden', className)}>
      <div
        className={cn('flex w-max items-center gap-4 pr-4', reverse ? 'marquee-reverse' : 'marquee')}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={cn(
              'inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line px-5 py-2.5 font-mono text-sm text-text-body transition-colors duration-300 hover:border-primary/60 hover:text-white',
              i % 5 === 0 && 'border-primary/40 text-primary-soft',
              i % 5 === 2 && 'border-accent/40 text-accent-soft',
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', i % 2 ? 'bg-accent' : 'bg-primary')} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
