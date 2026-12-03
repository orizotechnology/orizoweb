# Orizo Technologies — 3D Website

Premium 3D marketing website for Orizo Technologies: business solutions for
large & small scale enterprises and EdTech platform development.

## Stack
- **Next.js 14** (App Router, TypeScript) — SSR/SSG for SEO
- **React Three Fiber + Three.js** — 3D hero: floating code terminal "written" by orbiting AI agents
- **Tailwind CSS** — light design system (white bg, black text, orange buttons)
- **Framer Motion** — scroll animations & reveals
- **next/og** — dynamic Open Graph image

## Getting Started
```bash
npm install
npm run dev      # http://localhost:3000
npm run build     # production build
npm start         # serve production build
```

## SEO Features
- Per-page metadata, OpenGraph, Twitter cards
- JSON-LD structured data (Organization, Service ItemList)
- Auto-generated `sitemap.xml` and `robots.txt`
- Dynamic OG image at `/opengraph-image`
- Semantic HTML, ARIA labels, accessible forms
- Lazy-loaded 3D (SSR-safe), low-end device fallback

## Structure
```
app/
  page.tsx              # Home (3D hero, stats, services, testimonials)
  services/             # Full service portfolio (enterprise, SMB, EdTech, AI, cloud, apps)
  about/                # Mission, values, team
  case-studies/         # 4 detailed case studies with metrics
  contact/              # Contact form + details
  sitemap.ts, robots.ts # SEO automation
components/
  Scene3D.tsx            # Three.js scene (particles, core, orbitals)
  Hero3D.tsx             # Client-only dynamic wrapper + fallback
  Navbar.tsx, Footer.tsx
  ui.tsx                 # Reveal, Counter, SectionHeading
```

## 3D Performance
- Hero 3D is dynamically imported (`ssr: false`) so the page renders instantly for crawlers
- Low-end devices (mobile, few cores, reduced-motion) get an animated gradient fallback
- `dpr` capped at 1.8 to limit GPU load
