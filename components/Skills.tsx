'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const engineering = [
  'ESP32', 'Raspberry Pi', 'Arduino', 'PCB Design',
  'LabVIEW', 'MATLAB', 'OrCAD', 'Proteus',
  'C', 'C++', 'Embedded Systems', 'IoT', 'TCP/IP',
]

const aiAndSoftware = [
  'Claude API', 'Prompt Engineering', 'Next.js', 'React',
  'Python', 'Node.js', 'Tailwind CSS', 'Vercel',
  'FastAPI', 'Git',
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
}

const tag = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

function TagGroup({
  title,
  subtitle,
  items,
  variant,
  inView,
}: {
  title: string
  subtitle: string
  items: string[]
  variant: 'teal' | 'amber'
  inView: boolean
}) {
  const isTeal = variant === 'teal'

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-syne font-semibold text-lg text-[var(--color-off-white)] mb-1">
          {title}
        </h3>
        <p className="font-mono text-xs text-[var(--color-muted)] tracking-wide">
          {subtitle}
        </p>
      </div>

      <motion.div
        className="flex flex-wrap gap-2.5"
        variants={container}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {items.map((item) => (
          <motion.span
            key={item}
            variants={tag}
            className={`
              inline-block font-mono text-xs px-3 py-1.5 rounded-sm
              border transition-all duration-200 cursor-default select-none
              ${
                isTeal
                  ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-[rgba(13,148,136,0.07)] hover:bg-[rgba(13,148,136,0.15)]'
                  : 'border-[var(--color-accent)] text-[var(--color-accent)] bg-[rgba(245,158,11,0.07)] hover:bg-[rgba(245,158,11,0.15)]'
              }
            `}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="skills"
      ref={ref}
      className="bg-[var(--color-surface)]"
    >
      <div className="section-container">

        {/* Heading */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Stack &amp; Skills<span>.</span>
        </motion.h2>

        {/* Legend */}
        <motion.div
          className="flex gap-6 mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
            <span className="font-mono text-xs text-[var(--color-muted)]">Engineering</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span className="font-mono text-xs text-[var(--color-muted)]">AI &amp; Software</span>
          </div>
        </motion.div>

        {/* Two-column tag groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <TagGroup
            title="Engineering"
            subtitle="Hardware, embedded systems, and low-level fundamentals"
            items={engineering}
            variant="teal"
            inView={inView}
          />
          <TagGroup
            title="AI &amp; Software"
            subtitle="Modern stack for shipping AI-powered products"
            items={aiAndSoftware}
            variant="amber"
            inView={inView}
          />
        </div>

      </div>
    </section>
  )
}
