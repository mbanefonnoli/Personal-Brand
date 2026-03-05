'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pillars = [
  {
    title: 'Build Fast, Build Real',
    body: 'From idea to deployed product in days, not months.',
    icon: '⚡',
  },
  {
    title: 'Two Worlds, One Builder',
    body: 'Hardware to software. Nigeria to Romania. Engineering to AI.',
    icon: '🌍',
  },
  {
    title: 'Engineer + Entrepreneur',
    body: "I don't just build for employers. I identify problems, validate markets, and ship solutions.",
    icon: '🔧',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="bg-[var(--color-background)]">
      <div className="section-container">

        {/* Section heading */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          About<span>.</span>
        </motion.h2>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — Bio */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Asymmetric accent line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[var(--color-primary)]" />
              <span className="text-xs font-mono text-[var(--color-muted)] tracking-widest uppercase">
                Who I am
              </span>
            </div>

            <p className="font-mono text-[var(--color-muted)] text-sm leading-[1.9] mb-5">
              I&apos;m a systems engineer by training with an{' '}
              <span className="text-[var(--color-off-white)]">
                MSc in IT for Telecommunications
              </span>{' '}
              from Gheorghe Asachi Technical University, Romania. My background
              covers embedded systems, IoT, PCB design, and software engineering
              across companies including{' '}
              <span className="text-[var(--color-off-white)]">Silicon Service</span>{' '}
              and{' '}
              <span className="text-[var(--color-off-white)]">Vitesco Technologies</span>.
            </p>

            <p className="font-mono text-[var(--color-muted)] text-sm leading-[1.9]">
              In the last two years I&apos;ve shifted into building{' '}
              <span className="text-[var(--color-primary)]">AI-powered products</span>{' '}
              — deploying real tools using Claude API, Next.js, Python, and Kling AI.
              I move fast, I ship real things, and I operate across{' '}
              <span className="text-[var(--color-off-white)]">
                Nigerian and Romanian markets
              </span>{' '}
              simultaneously.
            </p>

            {/* Small stat row */}
            <div className="mt-8 flex gap-8">
              {[
                { value: '10+', label: 'Years engineering' },
                { value: '5+', label: 'AI products built' },
                { value: '2', label: 'Markets active' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-syne font-bold text-2xl text-[var(--color-primary)]">
                    {stat.value}
                  </p>
                  <p className="font-mono text-xs text-[var(--color-muted)] mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Brand pillar cards */}
          <div className="flex flex-col gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="group relative bg-[var(--color-surface)] border border-white/5 rounded-sm p-6 hover:border-[var(--color-primary)] transition-all duration-300 cursor-default"
                style={{
                  boxShadow: 'none',
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                }}
                whileHover={{
                  boxShadow: 'var(--glow-teal)',
                }}
              >
                {/* Asymmetric left border accent */}
                <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-[var(--color-primary)] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <p className="font-syne font-semibold text-[var(--color-off-white)] text-base mb-2">
                  {pillar.title}
                </p>
                <p className="font-mono text-[var(--color-muted)] text-sm leading-relaxed">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
