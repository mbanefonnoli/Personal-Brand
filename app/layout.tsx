import type { Metadata } from 'next'
import { Syne, DM_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nnoli Mbanefo Nnaemeka — Engineer. Builder. AI-powered.',
  description:
    'I build AI-powered products and tools — combining an MSc in telecommunications engineering with modern AI to go from problem to solution fast. Based in Romania.',
  keywords: [
    'Nnoli Mbanefo Nnaemeka',
    'Mbanefo Nnoli',
    'Nnaemeka Nnoli',
    'AI engineer',
    'product builder',
    'Next.js',
    'Claude API',
    'Romania',
    'Nigeria',
    'embedded systems',
    'IoT',
    'freelance',
  ],
  authors: [{ name: 'Nnoli Mbanefo Nnaemeka' }],
  creator: 'Nnoli Mbanefo Nnaemeka',
  metadataBase: new URL('https://mbanefo.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mbanefo.vercel.app',
    title: 'Nnoli Mbanefo Nnaemeka — Engineer. Builder. AI-powered.',
    description:
      'I build AI-powered products and tools — combining an MSc in telecommunications engineering with modern AI to go from problem to solution fast.',
    siteName: 'Nnoli Mbanefo Nnaemeka',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nnoli Mbanefo Nnaemeka — Engineer. Builder. AI-powered.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nnoli Mbanefo Nnaemeka — Engineer. Builder. AI-powered.',
    description:
      'I build AI-powered products and tools — combining an MSc in telecommunications engineering with modern AI to go from problem to solution fast.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmMono.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
