/**
 * ============================================================================
 *  THEME — single source of truth for the visual language of the portfolio.
 *  Colors, gradients, typography, motion, shadows and layout tokens live here.
 *  Tailwind (tailwind.config.js) and components consume these tokens directly.
 * ============================================================================
 */

const theme = {
  /* ------------------------------------------------------------------ */
  /*  Color palette — "Ink & Signal": deep-space ink + violet/cyan duo   */
  /* ------------------------------------------------------------------ */
  palette: {
    ink: {
      DEFAULT: '#05060a', // page background
      800: '#0a0c13', // raised surface
      700: '#10131d', // card surface
      600: '#171b29', // hover surface
    },
    surface: {
      DEFAULT: '#0a0c13',
      light: '#10131d',
    },
    primary: {
      DEFAULT: '#8b5cf6', // electric violet
      soft: '#a78bfa',
      deep: '#6d28d9',
      dim: '#2a1a54',
    },
    accent: {
      DEFAULT: '#22d3ee', // signal cyan
      soft: '#67e8f9',
      deep: '#0891b2',
      dim: '#0e3a46',
    },
    text: {
      high: '#f4f4f6',
      body: '#a2a5b1',
      low: '#6b6e7c',
      faint: '#3d4049',
    },
    border: {
      DEFAULT: 'rgba(255,255,255,0.08)',
      strong: 'rgba(255,255,255,0.16)',
      primary: 'rgba(139,92,246,0.35)',
      accent: 'rgba(34,211,238,0.35)',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Gradients                                                          */
  /* ------------------------------------------------------------------ */
  gradients: {
    brand: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 45%, #22d3ee 100%)',
    text: 'linear-gradient(100deg, #c4b5fd 0%, #8b5cf6 35%, #22d3ee 100%)',
    orb: 'radial-gradient(circle at center, rgba(139,92,246,0.22) 0%, rgba(34,211,238,0.08) 45%, transparent 70%)',
    grid: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
  },

  /* ------------------------------------------------------------------ */
  /*  Typography                                                         */
  /* ------------------------------------------------------------------ */
  fonts: {
    display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
  },

  /* ------------------------------------------------------------------ */
  /*  Motion tokens — shared by Framer Motion variants & CSS             */
  /* ------------------------------------------------------------------ */
  motion: {
    easings: {
      outExpo: [0.16, 1, 0.3, 1],
      outQuart: [0.25, 1, 0.5, 1],
      inOut: [0.65, 0, 0.35, 1],
    },
    springs: {
      gentle: { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 },
      snappy: { type: 'spring', stiffness: 320, damping: 26 },
      bouncy: { type: 'spring', stiffness: 260, damping: 16 },
    },
    durations: {
      fast: 0.3,
      base: 0.6,
      slow: 1.0,
      slower: 1.6,
    },
    stagger: {
      tight: 0.04,
      base: 0.08,
      loose: 0.14,
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Shadows & glows                                                    */
  /* ------------------------------------------------------------------ */
  shadows: {
    glow: '0 0 40px rgba(139,92,246,0.35)',
    glowAccent: '0 0 40px rgba(34,211,238,0.30)',
    card: '0 24px 60px -24px rgba(0,0,0,0.65)',
    button: '0 10px 34px -10px rgba(139,92,246,0.55)',
  },

  /* ------------------------------------------------------------------ */
  /*  Layout                                                             */
  /* ------------------------------------------------------------------ */
  layout: {
    maxWidth: '80rem', // max-w-7xl
    gutter: '1.5rem',
    sectionY: '7rem',
    radius: {
      card: '1.25rem',
      pill: '9999px',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Breakpoints (mirrors Tailwind defaults; used by JS hooks)          */
  /* ------------------------------------------------------------------ */
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
}; // semicolon required: the destructured export below would otherwise be parsed as a call expression (ASI hazard in jiti/transpilers)

export const {
  palette,
  gradients,
  fonts,
  motion,
  shadows,
  layout,
  breakpoints,
} = theme

export default theme
