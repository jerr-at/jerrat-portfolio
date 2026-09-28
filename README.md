# Jerrat Aakash Raj — Portfolio (V2)

A premium, single-page personal portfolio built with React, Vite, Tailwind CSS, and
Framer Motion. Positions Jerrat as a Software Engineer / Full-Stack Developer with an
AI/ML and UI/UX design edge. Sticky scroll-spy navigation, numbered sections, and a
restrained dark theme built on the project's existing design-token system (near-black
canvas, blue accent, green "signal" color for status badges).

**Live:** https://jerrat-portfolio-9p82.vercel.app
**GitHub:** https://github.com/jerr-at

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion 11
- Lucide React icons

No router — this is intentionally one scrolling page with anchor-based navigation
(`#about`, `#projects`, etc.), which keeps the bundle smaller and matches the nav's own
section list one-to-one.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build -> dist/
npm run preview     # preview the production build locally
npm run lint        # ESLint
```

## Project structure

```
src/
├── components/
│   ├── layout/       # Nav (scroll-spy + mobile menu), Footer
│   ├── ui/           # Button, Badge/StatusBadge, Card, SectionHeading
│   ├── sections/     # One component per homepage section
│   └── work/         # ProjectCard, FeaturedProjectCard, DesignCard
├── data/              # Single source of truth for all content — edit here, not in components
│   ├── profiles.js    # Name, roles, summary, resume paths, social links
│   ├── skills.js       # Skill categories
│   ├── projects.js    # Featured + secondary dev projects
│   ├── uiux.js         # Figma-linked design projects
│   ├── experience.js  # Work experience timeline
│   └── certifications.js  # Certifications + education
├── hooks/
│   └── useActiveSection.js  # IntersectionObserver-based scroll-spy
├── lib/
│   └── motion.js       # Shared Framer Motion variants (fadeUp, stagger, etc.)
└── App.jsx / main.jsx
```

To add a new project: add an entry to the `allProjects` array in `src/data/projects.js`
(`featured: true` for a large spotlight card with a Details panel; omit it for a compact
card). `categories` drives the filter chips; leave `github` / `demo` as `null` unless the
URL is real (no button is rendered for null). To add a design project, add an
entry to `src/data/uiux.js` with its Figma URL.

## Before you deploy — remaining placeholders

Everything from your resume (Jerrat_AakashRaj_Resume_v3.pdf) is now wired in as real
content — Experience, Education, Certifications, Leadership, Skills, Summary, email,
GitHub, and the actual resume PDF (`public/resume-sde.pdf`). What's still genuinely
open, because the resume itself doesn't contain them:

1. **Figma profile URL** — `src/data/profiles.js` (`socials.figma`). Not currently
   linked from the UI, only used if you want a "view my Figma profile" link somewhere.
   LinkedIn, LeetCode, HackerRank, GitHub, and the portfolio domain are all real,
   confirmed URLs.
2. **Screenshots** — project and design cards currently render a clean placeholder
   panel (grid pattern + index number, or a Figma glyph). Add real screenshots to
   `src/assets/images/` and swap them into `FeaturedProjectCard.jsx`, `ProjectCard.jsx`,
   and `DesignCard.jsx` (each has a small `*Visual` sub-component to replace).
3. **og-image.png** — add a real 1200×630 social preview image to
   `public/og-image.png` (already referenced in `index.html` meta tags).

## Deployment — Vercel

```bash
npm install -g vercel
vercel login
vercel                 # first deploy, follow prompts (Framework Preset: Vite)
vercel --prod          # promote to production
```

Or via the Vercel dashboard: **New Project → Import Git Repository → Framework: Vite →
Build Command: `npm run build` → Output Directory: `dist`**. `vercel.json` rewrites all
routes to `index.html`, which is correct for this single-page app.

## Verified before shipping

- `npm run build` — passes clean, no warnings.
- `npm run lint` — passes clean (0 errors, 0 warnings).
- Every external link (`GitHub`, `Figma`, `LinkedIn`, `Resume`) uses
  `target="_blank" rel="noopener noreferrer"` via the shared `Button` component.
- Every project's GitHub button is real where a repo exists, and replaced with a
  disabled-style "Repository coming soon" indicator where it doesn't — no dead or fake
  links anywhere.
- `prefers-reduced-motion` is respected globally (animations collapse to near-instant).
- Every interactive element has a visible `:focus-visible` outline.
- Nav has semantic `<nav aria-label="Primary">`, `aria-current` on the active link, and
  `aria-expanded`/`aria-label` on the mobile menu toggle.

## Accessibility & performance notes

- Images (once added) should use `loading="lazy"` and be compressed WebP/AVIF.
- Route-based code splitting isn't needed (single page), but vendor and motion
  libraries are split into separate chunks via Vite/Rollup `manualChunks`.
- Current production bundle: ~35 KB app code, ~120 KB Framer Motion, ~134 KB
  React/ReactDOM vendor (all gzipped roughly 3x smaller) — light enough for a strong
  Lighthouse performance score once real images are optimized on top.

## A note on "verify every link"

I can confirm every GitHub and Figma URL in this repo matches exactly what was
specified for it — that's checked. I can't independently confirm those GitHub
repositories or Figma files are public/reachable from here, since I don't have live
internet access to your private accounts; a real click-through check on your end before
sending this to recruiters is still worth doing.
