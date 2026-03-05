# Mbanefo Nnoli — Personal Brand Portfolio

**Tech stack:** Next.js 14 · Tailwind CSS · Framer Motion · Formspree
**Deploy target:** Vercel

---

## Local Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create a `.env.local` file in the root (never commit this):

```bash
# No required env vars yet.
# Add secrets here as needed — e.g. API keys.
```

---

## Formspree Setup (contact form)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — copy your endpoint URL (looks like `https://formspree.io/f/xxxxxxxx`)
3. Open [components/Contact.tsx](components/Contact.tsx)
4. Find the line: `const res = await fetch('YOUR_FORMSPREE_ENDPOINT', {`
5. Replace `YOUR_FORMSPREE_ENDPOINT` with your actual URL

---

## Deployment to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (first time — follow the prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B — GitHub Integration

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site is live in ~60 seconds

### Custom Domain (optional)
- In Vercel dashboard → your project → Settings → Domains
- Add your domain and follow the DNS instructions

---

## OG Image

Replace `public/og-image.png` with a 1200×630 image of your choosing.
Recommended: use [og-image.vercel.app](https://og-image.vercel.app) or design one in Figma/Canva.

---

## File Structure

```
app/
  layout.tsx      — root layout, fonts, meta tags
  page.tsx        — single page, imports all sections
  globals.css     — CSS variables, base styles, noise texture
components/
  Navbar.tsx      — fixed nav, transparent-to-dark, hamburger
  Hero.tsx        — fullscreen hero, animated teal background
  About.tsx       — bio + brand pillar cards
  Skills.tsx      — teal/amber tag clouds
  Projects.tsx    — project cards with status badges
  Timeline.tsx    — alternating vertical timeline
  Contact.tsx     — contact blocks + Formspree form
  Footer.tsx      — minimal footer
tasks/
  todo.md         — build plan
  lessons.md      — self-correction log
public/
  og-image.png    — Open Graph image (replace with real one)
vercel.json       — Vercel config
```

---

## Version 2 Ideas

- Add a real profile photo in the About section
- Blog/Writing section (MDX-based)
- Dark/light mode toggle
- Project detail pages with case studies
- Analytics (Vercel Analytics — free tier)
- Cal.com integration for booking calls
