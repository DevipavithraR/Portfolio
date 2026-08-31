import { useMediaQuery } from './useMediaQuery'

/** Matches the OS/browser "reduce motion" accessibility setting. */
export const usePrefersReducedMotion = () =>
  useMediaQuery('(prefers-reduced-motion: reduce)')
