# Devi Pavithra R — 3D Portfolio

A premium, motion-rich 3D portfolio for **Devi Pavithra R** — Full Stack Developer (Web, Mobile & AI-Integrated Systems). Built with React, Three.js and Framer Motion, with every piece of content sourced from the resume (`Devi_Pavithra_R_Resume.pdf`).

![Stack](https://img.shields.io/badge/React-18-61dafb) ![Three.js](https://img.shields.io/badge/Three.js-r169-white) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Docker](https://img.shields.io/badge/Docker-ready-2496ed)

---

## ✨ Highlights

| Area | Details |
| --- | --- |
| **Interactive 3D hero** | Liquid-distortion icosahedron (custom GLSL-backed material), particle fields, floating geometry, pointer parallax rig |
| **Motion graphics** | Preloader with kinetic wordmark, per-letter hero reveal, dual-direction tech marquee, scroll-linked word-by-word storytelling, animated timeline spine, self-typing agent terminal, shine sweeps, magnetic buttons, 3D tilt cards |
| **Interactive 3D skills sphere** | 34 skill tags distributed on a Fibonacci sphere (CSS 3D + rAF), drag to rotate |
| **Original artwork** | Every project card carries a hand-built generative SVG composition — no stock imagery |
| **Smooth scroll** | Lenis with reduced-motion fallback |
| **Production ready** | Multi-stage Docker build, nginx SPA serving, gzip, caching & security headers, chunk splitting |

## 🧱 Tech stack

- **React 18** + **Vite 5**
- **Three.js** via **@react-three/fiber** + **@react-three/drei**
- **Framer Motion 11** (reveals, parallax, scroll-linked animations)
- **Lenis** smooth scrolling
- **Tailwind CSS 3** driven by a centralized **`src/theme/theme.js`**
- **lucide-react** icons

## 📁 Project structure

```
├── index.html                  # Entry HTML (fonts, meta)
├── public/
│   ├── favicon.svg
│   └── Devi_Pavithra_R_Resume.pdf   # Served for the "Download Résumé" button
├── src/
│   ├── theme/theme.js          # ⭐ Single source of truth: palette, gradients,
│   │                           #    typography, motion tokens, layout, shadows
│   ├── data/content.js         # ⭐ All portfolio content (from the resume)
│   ├── styles/index.css        # Tailwind layers + custom utilities & keyframes
│   ├── lib/utils.js            # cn(), scrollToSection()
│   ├── hooks/                  # useLenis, useMediaQuery, usePrefersReducedMotion
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, ScrollProgress
│   │   ├── ui/                 # Reusable primitives: Preloader, Cursor, Magnetic,
│   │   │                       #   TiltCard, Reveal, SectionHeading, Counter,
│   │   │                       #   Marquee, ScrollFloatText, ProjectArt
│   │   ├── three/              # HeroScene (R3F canvas), DistortSphere
│   │   └── sections/           # Hero, Ticker, About, Experience, Skills,
│   │                           #   AIToolkit, Projects, Achievements, Education,
│   │                           #   Contact
│   ├── App.jsx
│   └── main.jsx
├── Dockerfile                  # Multi-stage: node build → nginx serve
├── nginx.conf                  # SPA fallback, gzip, cache, security headers
└── tailwind.config.js          # Extends tokens from src/theme/theme.js
```

## 🚀 Getting started

```bash
# 1. Install
npm install

# 2. Develop (http://localhost:3000)
npm run dev

# 3. Production build + local preview
npm run build
npm run preview
```

## 🐳 Docker

```bash
# Build the image
docker build -t devi-portfolio .

# Run (http://localhost:8080)
docker run -d -p 8080:80 --name devi-portfolio devi-portfolio
```

The nginx config includes SPA fallback routing, gzip compression, immutable caching for hashed assets, `no-cache` for the HTML shell, and baseline security headers.

## 🎨 Customization

- **Content** — edit `src/data/content.js` (identity, stats, experience, projects, skills, AI toolkit, achievements, education). Everything on the page reads from this file.
- **Theme** — edit `src/theme/theme.js`. Tailwind (`tailwind.config.js`) consumes these tokens, so one change propagates everywhere.
- **Social links** — replace the `#` placeholders in `identity.links` (`github`, `linkedin`) in `src/data/content.js`.
- **3D scene** — tune `src/components/three/DistortSphere.jsx` (material, distort, satellites) and `HeroScene.jsx` (lights, particles, parallax).

## ♿ Accessibility & performance

- Honors `prefers-reduced-motion` (disables smooth scroll, heavy animations, CSS motion)
- Custom cursor and 3D canvases degrade gracefully on touch/small screens
- WebGL capped at `dpr 1.75` with adaptive DPR; three.js isolated in its own chunk
- Semantic landmarks, aria-labels on interactive controls, keyboard-focusable nav

---

© 2026 Devi Pavithra R. All rights reserved.
