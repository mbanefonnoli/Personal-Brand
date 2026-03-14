'use client'

/**
 * Sanity Studio — client-only (cannot run server-side)
 * Dev:  http://localhost:3000/studio
 * Prod: https://yoursite.vercel.app/studio
 */
import dynamic from 'next/dynamic'
import config from '@/sanity.config'

const NextStudio = dynamic(
  () => import('next-sanity/studio').then((mod) => mod.NextStudio),
  { ssr: false }
)

export default function StudioPage() {
  return <NextStudio config={config} />
}
