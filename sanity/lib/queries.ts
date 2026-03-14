import { client } from './client'

// ─── TYPE DEFINITIONS ───────────────────────────────────────

export type ProjectStatus =
  | 'live'
  | 'published'
  | 'deployed'
  | 'in-use'
  | 'validating'
  | 'in-review'

export interface SanityProject {
  _id: string
  title: string
  description: string
  stack: string[]
  status: ProjectStatus
  url: string | null
  order: number
}

export interface SanityTimelineEntry {
  _id: string
  role: string
  organization: string
  period: string
  type: 'work' | 'education'
  order: number
}

export interface SanityStat {
  value: string
  label: string
}

export interface SanitySettings {
  engineeringSkills: string[]
  aiSoftwareSkills: string[]
  stats: SanityStat[]
  email: string
  linkedinUrl: string
  location: string
  availabilityText: string
}

// ─── QUERIES ────────────────────────────────────────────────

export async function getProjects(): Promise<SanityProject[]> {
  return client.fetch(
    `*[_type == "project"] | order(order asc) {
      _id,
      title,
      description,
      stack,
      status,
      url,
      order
    }`
  )
}

export async function getTimelineEntries(): Promise<SanityTimelineEntry[]> {
  return client.fetch(
    `*[_type == "timelineEntry"] | order(order asc) {
      _id,
      role,
      organization,
      period,
      type,
      order
    }`
  )
}

export async function getSiteSettings(): Promise<SanitySettings | null> {
  return client.fetch(
    `*[_type == "siteSettings"][0] {
      engineeringSkills,
      aiSoftwareSkills,
      stats,
      email,
      linkedinUrl,
      location,
      availabilityText
    }`
  )
}
