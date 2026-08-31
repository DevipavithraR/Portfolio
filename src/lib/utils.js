/** Tiny classname joiner — keeps JSX readable without extra deps. */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/** Smoothly scrolls to a section id, honoring Lenis when present. */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
