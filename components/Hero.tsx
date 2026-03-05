'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { track } from '@vercel/analytics'

/* ─────────────────────────────────────────
   ANIMATED BACKGROUND — canvas-based moving
   teal gradient orbs (performant, no library)
   ───────────────────────────────────────── */
function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let w = 0
    let h = 0

    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Define soft gradient orbs
    const orbs = [
      { x: 0.2, y: 0.3, r: 0.35, speed: 0.00008, phase: 0, color: '13,148,136' },
      { x: 0.75, y: 0.6, r: 0.28, speed: 0.00006, phase: Math.PI, color: '13,148,136' },
      { x: 0.5, y: 0.8, r: 0.22, speed: 0.00010, phase: Math.PI / 2, color: '20,184,166' },
    ]

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      orbs.forEach((orb) => {
        const ox = (orb.x + Math.sin(t * orb.speed + orb.phase) * 0.12) * w
        const oy = (orb.y + Math.cos(t * orb.speed * 1.3 + orb.phase) * 0.1) * h
        const radius = orb.r * Math.min(w, h)

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius)
        grad.addColorStop(0, `rgba(${orb.color}, 0.18)`)
        grad.addColorStop(0.5, `rgba(${orb.color}, 0.06)`)
        grad.addColorStop(1, `rgba(${orb.color}, 0)`)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(ox, oy, radius, 0, Math.PI * 2)
        ctx.fill()
      })

      t++
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}

/* ─────────────────────────────────────────
   FRAMER MOTION VARIANTS
   ───────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ─────────────────────────────────────────
   HERO COMPONENT
   ───────────────────────────────────────── */
export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated teal mesh background */}
      <AnimatedBackground />

      {/* Bottom fade-to-background */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--color-background))',
        }}
      />

      {/* Hero content */}
      <div className="section-container relative z-20 pt-28 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Location badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--color-muted)] tracking-widest uppercase mb-6 border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
              Constanta, Romania
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-syne text-[clamp(3rem,8vw,7rem)] font-800 leading-none tracking-tight text-[var(--color-off-white)] mb-4"
            style={{ fontWeight: 800 }}
          >
            <span className="text-[var(--color-primary)] glow-teal-text">
              Nnoli
            </span>{' '}
            Mbanefo Nnaemeka
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-[clamp(0.9rem,2vw,1.1rem)] text-[var(--color-muted)] tracking-widest uppercase mb-8"
          >
            Engineer.{' '}
            <span className="text-[var(--color-off-white)]">Builder.</span>{' '}
            <span className="text-[var(--color-accent)]">AI-powered.</span>
          </motion.p>

          {/* One-liner */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-[clamp(0.9rem,1.6vw,1.05rem)] text-[var(--color-muted)] leading-relaxed max-w-2xl mb-12"
          >
            I build AI-powered products and tools — combining an MSc in
            telecommunications engineering with modern AI to go from problem
            to solution fast.{' '}
            <span className="text-[var(--color-off-white)]">
              Based in Romania. Originally from Nigeria. Working across both.
            </span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            {/* Primary CTA — amber */}
            <button
              onClick={() => { track('cta_view_work'); handleScroll('#projects') }}
              className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-[#0A0F0F] font-mono font-medium text-sm px-6 py-3 rounded-sm hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wide"
              style={{ boxShadow: 'var(--glow-amber)' }}
            >
              View My Work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Secondary CTA — teal outline */}
            <button
              onClick={() => { track('cta_get_in_touch'); handleScroll('#contact') }}
              className="inline-flex items-center gap-2 border border-[var(--color-primary)] text-[var(--color-primary)] font-mono font-medium text-sm px-6 py-3 rounded-sm hover:bg-[var(--color-primary)] hover:text-[var(--color-background)] active:scale-95 transition-all duration-200 tracking-wide"
            >
              Get In Touch
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          aria-hidden="true"
        >
          <span className="text-[10px] font-mono text-[var(--color-muted)] tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-[var(--color-muted)] to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  )
}
