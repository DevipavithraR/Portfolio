import theme from './src/theme/theme'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: theme.palette.ink,
        surface: theme.palette.surface,
        primary: theme.palette.primary,
        accent: theme.palette.accent,
        line: theme.palette.border,
      },
      fontFamily: {
        display: [...theme.fonts.display],
        sans: [...theme.fonts.body],
        mono: [...theme.fonts.mono],
      },
      backgroundImage: {
        'brand-gradient': theme.gradients.brand,
        'text-gradient': theme.gradients.text,
      },
      boxShadow: {
        glow: theme.shadows.glow,
        'glow-accent': theme.shadows.glowAccent,
        card: theme.shadows.card,
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        'spin-slower': 'spin 28s linear infinite',
        'float': 'float 7s ease-in-out infinite',
        'float-delayed': 'float 9s ease-in-out 1.5s infinite',
        'shine': 'shine 3.2s linear infinite',
        'blink': 'blink 1.05s step-end infinite',
        'pulse-soft': 'pulseSoft 3.4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(240%) skewX(-18deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
