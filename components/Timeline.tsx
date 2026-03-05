'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface TimelineEntry {
  role: string
  org: string
  period: string
  type: 'education' | 'work'
}

const entries: TimelineEntry[] = [
  {
    role: 'MSc IT for Telecommunications',
    org: 'Gheorghe Asachi University, Romania',
    period: '2021 – 2023',
    type: 'education',
  },
  {
    role: 'System Engineer',
    org: 'Silicon Service, Iași, Romania',
    period: 'Jan 2022 – Dec 2022',
    type: 'work',
  },
  {
    role: 'Hardware Engineering Intern',
    org: 'Vitesco Technologies, Iași, Romania',
    period: 'Jun 2020 – Jul 2020',
    type: 'work',
  },
  {
    role: 'IT Support Intern',
    org: 'SCC, Iași, Romania',
    period: 'Jun 2018 – Aug 2018',
    type: 'work',
  },
  {
    role: 'IT Support Specialist',
    org: 'Transmission Company of Nigeria, Abuja',
    period: 'Jan 2015 – Feb 2016',
    type: 'work',
  },
  {
    role: 'National Diploma, Computer Engineering',
    org: 'Federal Polytechnic Nekede, Nigeria',
    period: '2013 – 2015',
    type: 'education',
  },
]

function TimelineItem({
  entry,
  index,
  inView,
}: {
  entry: TimelineEntry
  index: number
  inView: boolean
}) {
  const isEven = index % 2 === 0

  return (
    <div className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-4 md:gap-8">

      {/* Left content (even index on desktop) */}
      <motion.div
        className={`${isEven ? 'block' : 'hidden md:block'} text-right`}
        initial={{ opacity: 0, x: isEven ? 24 : 0 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      >
        {isEven && (
          <div className="inline-block text-right">
            <p className="font-syne font-semibold text-sm text-[var(--color-off-white)] leading-snug">
              {entry.role}
            </p>
            <p className="font-mono text-xs text-[var(--color-muted)] mt-1">{entry.org}</p>
            <p className="font-mono text-xs text-[var(--color-primary)] mt-1.5">{entry.period}</p>
          </div>
        )}
      </motion.div>

      {/* Center — dot */}
      <div className="flex flex-col items-center">
        <motion.div
          className="relative z-10 w-3 h-3 rounded-full bg-[var(--color-accent)] border-2 border-[var(--color-background)] mt-1 shrink-0"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.3, delay: index * 0.08 + 0.1 }}
          style={{ boxShadow: 'var(--glow-amber)' }}
        />
      </div>

      {/* Right content (odd index on desktop, ALL on mobile) */}
      <motion.div
        className={`${!isEven ? 'block' : 'hidden md:block'} md:text-left`}
        initial={{ opacity: 0, x: !isEven ? -24 : 0 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      >
        {(!isEven) && (
          <div>
            <p className="font-syne font-semibold text-sm text-[var(--color-off-white)] leading-snug">
              {entry.role}
            </p>
            <p className="font-mono text-xs text-[var(--color-muted)] mt-1">{entry.org}</p>
            <p className="font-mono text-xs text-[var(--color-primary)] mt-1.5">{entry.period}</p>
          </div>
        )}
      </motion.div>

    </div>
  )
}

export default function Timeline() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="background" ref={ref} className="bg-[var(--color-surface)]">
      <div className="section-container">

        {/* Heading */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Background<span>.</span>
        </motion.h2>

        {/* Timeline wrapper */}
        <div className="relative max-w-3xl mx-auto">

          {/* Vertical teal line */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-px bg-[var(--color-primary)] opacity-30 hidden md:block"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.2 }}
            style={{ transformOrigin: 'top' }}
          />

          {/* Mobile vertical line */}
          <motion.div
            className="absolute left-[calc(50%-0.5px)] top-2 bottom-2 w-px bg-[var(--color-primary)] opacity-30 md:hidden"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.2 }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="flex flex-col gap-10">
            {entries.map((entry, i) => (
              <TimelineItem key={`${entry.role}-${i}`} entry={entry} index={i} inView={inView} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
