'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { track } from '@vercel/analytics'

type Status = 'live' | 'published' | 'deployed' | 'in-use' | 'validating' | 'in-review'

interface Project {
  title: string
  description: string
  stack: string[]
  status: Status
  url: string | null  // null = link not added yet
}

const projects: Project[] = [
  {
    title: 'Lab Result Interpreter',
    description:
      'Upload a lab report — get a plain-language explanation of every result. Built for the 1 billion people who receive confusing medical data each year.',
    stack: ['Next.js', 'Claude API', 'Vercel'],
    status: 'live',
    url: 'https://lab-buddy-woad.vercel.app/app',
  },
  {
    title: 'Brain Health Ebook',
    description:
      "13-chapter science-backed guide to preventing Alzheimer's — built from AI-structured research and fully humanized for a general audience.",
    stack: ['Claude', 'Research synthesis', 'Gumroad'],
    status: 'in-review',
    url: 'https://drive.google.com/drive/folders/13DlP17tlsdLFFnf0MOp808dMZH8s4Flk?usp=drive_link',
  },
  {
    title: 'Social Media Content System',
    description:
      'Multi-brand content tool with custom AI skills, brand discovery forms, and automated client briefs. Built for content agencies.',
    stack: ['React', 'Vercel', 'Claude API', 'Google Sheets'],
    status: 'deployed',
    url: null, // TODO: add your link here
  },
  {
    title: 'AI Video Creation Workflow',
    description:
      'Template-based system for creating satisfying build-from-scratch social media videos for small businesses using AI image generation.',
    stack: ['Kling AI', 'Prompt Engineering', 'CapCut'],
    status: 'in-use',
    url: null, // TODO: add your link here
  },
  {
    title: 'Baby Gear Cleaning Service',
    description:
      'Market research and launch strategy for a pickup and delivery baby gear cleaning service in Constanta, Romania. Market gap validated.',
    stack: ['Market Research', 'Google Forms', 'Facebook'],
    status: 'validating',
    url: null, // TODO: add your link here
  },
]

const statusConfig: Record<Status, { label: string; className: string }> = {
  live: {
    label: 'Live',
    className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  published: {
    label: 'Published',
    className: 'bg-[rgba(245,158,11,0.1)] text-[var(--color-accent)] border-[rgba(245,158,11,0.3)]',
  },
  deployed: {
    label: 'Deployed',
    className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  'in-use': {
    label: 'In Use',
    className: 'bg-[rgba(13,148,136,0.1)] text-[var(--color-primary)] border-[rgba(13,148,136,0.3)]',
  },
  validating: {
    label: 'Validating',
    className: 'bg-white/5 text-[var(--color-muted)] border-white/10',
  },
  'in-review': {
    label: 'In Review',
    className: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  },
}

function ExternalLinkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
      className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[var(--color-primary)]"
    >
      <path
        d="M2 11L11 2M11 2H6M11 2V7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CardContent({ project }: { project: Project }) {
  const { label, className } = statusConfig[project.status]

  return (
    <>
      {/* Top row — title + external link icon + status badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-1.5 min-w-0">
          <h3 className="font-syne font-semibold text-[var(--color-off-white)] text-base leading-tight">
            {project.title}
          </h3>
          {project.url && <ExternalLinkIcon />}
        </div>
        <span
          className={`shrink-0 inline-block font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border ${className}`}
        >
          {label}
        </span>
      </div>

      {/* Description */}
      <p className="font-mono text-[var(--color-muted)] text-xs leading-[1.85] flex-1">
        {project.description}
      </p>

      {/* Stack tags + link hint */}
      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] text-[var(--color-muted)] bg-white/[0.04] border border-white/[0.07] px-2 py-0.5 rounded-sm"
          >
            {tech}
          </span>
        ))}
        {!project.url && (
          <span className="font-mono text-[10px] text-[var(--color-muted)] opacity-40 ml-auto self-center">
            link coming
          </span>
        )}
      </div>
    </>
  )
}

function ProjectCard({ project, index, inView }: { project: Project; index: number; inView: boolean }) {
  const cardClass =
    'group relative bg-[var(--color-surface)] border border-white/5 rounded-sm p-6 flex flex-col gap-4 transition-all duration-300 hover:border-[var(--color-primary)]'

  const motionProps = {
    initial: { opacity: 0, y: 32 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: (index % 2) * 0.1 + Math.floor(index / 2) * 0.15,
    },
    whileHover: { boxShadow: 'var(--glow-teal)', y: -3 },
  }

  if (project.url) {
    return (
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('project_click', { project: project.title })}
        className={`${cardClass} cursor-pointer`}
        {...motionProps}
      >
        <CardContent project={project} />
      </motion.a>
    )
  }

  return (
    <motion.article
      className={`${cardClass} cursor-default`}
      {...motionProps}
    >
      <CardContent project={project} />
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" ref={ref} className="bg-[var(--color-background)]">
      <div className="section-container">

        {/* Heading */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          What I&apos;ve Built<span>.</span>
        </motion.h2>

        {/* Card grid — 2 col desktop, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>

      </div>
    </section>
  )
}
