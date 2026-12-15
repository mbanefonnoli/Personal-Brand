# Mbanefo Nnoli Portfolio — Build Plan

## Phase 2: Planning — v1 Build

**Stack:** Next.js 14 (App Router) · Tailwind CSS · Framer Motion · Formspree
**Deploy:** Vercel
**Complexity:** Ambitious (full site, animations, mobile-first)

---

## Setup

- [x] Initialize Next.js 14 project (manual setup — directory name incompatible with create-next-app)
- [x] Install Framer Motion
- [x] Configure Tailwind with custom CSS variables
- [x] Set up Google Fonts: Syne + DM Mono via `next/font`

---

## Core Files

- [x] `app/globals.css` — CSS variables, base styles, noise texture
- [x] `app/layout.tsx` — root layout, fonts, meta tags, Open Graph
- [x] `app/page.tsx` — imports all sections, smooth scroll

---

## Components (build in order, confirm after each)

- [x] `components/Navbar.tsx` — fixed, transparent→dark on scroll, MN monogram, hamburger
- [x] `components/Hero.tsx` — fullscreen, animated bg, staggered text, CTA buttons
- [x] `components/About.tsx` — two-column bio + three brand pillar cards
- [x] `components/Skills.tsx` — teal/amber tag clouds for Engineering + AI & Software
- [x] `components/Projects.tsx` — 2-col grid, hover glow, status badges
- [x] `components/Timeline.tsx` — alternating vertical timeline, teal line, amber dots
- [x] `components/Contact.tsx` — contact blocks + Formspree form
- [x] `components/Footer.tsx` — minimal single line

---

## Deployment

- [x] `vercel.json` — deployment config
- [x] `README.md` — setup and deployment instructions
- [x] Build passes clean (✓ Compiled successfully, zero errors, zero warnings)
- [ ] Replace `public/og-image.png` with a real 1200×630 image (you do this)
- [x] Add Formspree endpoint in `components/Contact.tsx` → https://formspree.io/f/xeerolln
- [x] Sanity CMS integrated (studio at /studio, project ID: 4xwqgi9d)
- [x] Add God's Coffee (https://www.godscoffee.ro/) as lead project
- [ ] Move project/timeline content into Sanity (currently rendering code fallbacks)
- [x] Deploy to Vercel → https://personal-brand-fawn.vercel.app/

---

## Rules (never violate)
- No purple · No generic gradients · No Inter/Roboto
- No UI component libraries (no shadcn, MUI, Chakra)
- Colors via CSS variables only — no hardcoded hex in components
- Formspree endpoint = `YOUR_FORMSPREE_ENDPOINT` placeholder
- `.env.local` never committed
