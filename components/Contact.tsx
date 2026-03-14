'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { track } from '@vercel/analytics'

interface ContactInfo {
  email: string
  linkedinUrl: string
  location: string
  availabilityText: string
}

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function Contact({ contactInfo }: { contactInfo: ContactInfo }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    try {
      const res = await fetch('https://formspree.io/f/xeerolln', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('success')
        setForm({ name: '', email: '', message: '' })
        track('contact_form_submitted')
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const inputClass =
    'w-full bg-[var(--color-background)] border border-white/10 text-[var(--color-off-white)] font-mono text-sm px-4 py-3 rounded-sm placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors duration-200'

  return (
    <section id="contact" ref={ref} className="bg-[var(--color-background)]">
      <div className="section-container">

        {/* Heading */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Let&apos;s Talk<span>.</span>
        </motion.h2>

        <div className="max-w-3xl mx-auto">

          {/* Subtext */}
          <motion.p
            className="font-mono text-[var(--color-muted)] text-sm text-center mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {contactInfo.availabilityText}
          </motion.p>

          {/* Three contact blocks */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Email */}
            <a href={`mailto:${contactInfo.email}`} onClick={() => track('contact_click_email')}>
              <div className="group flex flex-col items-center text-center gap-3 bg-[var(--color-surface)] border border-white/5 rounded-sm p-5 transition-all duration-300 hover:border-[var(--color-primary)] cursor-pointer" style={{ transition: 'border-color 0.3s' }}>
                <span className="text-[var(--color-muted)] group-hover:text-[var(--color-primary)] transition-colors duration-200">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.4"/></svg>
                </span>
                <div>
                  <p className="font-syne font-semibold text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Email</p>
                  <p className="font-mono text-xs text-[var(--color-off-white)] break-all leading-relaxed">{contactInfo.email}</p>
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('contact_click_linkedin')}>
              <div className="group flex flex-col items-center text-center gap-3 bg-[var(--color-surface)] border border-white/5 rounded-sm p-5 transition-all duration-300 hover:border-[var(--color-primary)] cursor-pointer" style={{ transition: 'border-color 0.3s' }}>
                <span className="text-[var(--color-muted)] group-hover:text-[var(--color-primary)] transition-colors duration-200">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2" y="2" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.4"/><path d="M6 8.5v6M6 5.5v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M10 14.5v-3.5a2 2 0 114 0v3.5M10 8.5v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </span>
                <div>
                  <p className="font-syne font-semibold text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">LinkedIn</p>
                  <p className="font-mono text-xs text-[var(--color-off-white)] break-all leading-relaxed">{contactInfo.linkedinUrl.replace('https://', '')}</p>
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex flex-col items-center text-center gap-3 bg-[var(--color-surface)] border border-white/5 rounded-sm p-5">
              <span className="text-[var(--color-muted)]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2a5.5 5.5 0 015.5 5.5c0 3.5-5.5 10.5-5.5 10.5S4.5 11 4.5 7.5A5.5 5.5 0 0110 2z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="7.5" r="1.5" stroke="currentColor" strokeWidth="1.4"/></svg>
              </span>
              <div>
                <p className="font-syne font-semibold text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Location</p>
                <p className="font-mono text-xs text-[var(--color-off-white)] break-all leading-relaxed">{contactInfo.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit button */}
            <div className="flex justify-center mt-2">
              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-[#0A0F0F] font-mono font-medium text-sm px-8 py-3 rounded-sm hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95 transition-all duration-200 tracking-wide"
                style={{ boxShadow: 'var(--glow-amber)' }}
              >
                {formState === 'submitting' ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#0A0F0F] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>

            {/* Feedback messages */}
            {formState === 'success' && (
              <p className="font-mono text-xs text-emerald-400 text-center mt-2">
                Message sent — I&apos;ll get back to you soon.
              </p>
            )}
            {formState === 'error' && (
              <p className="font-mono text-xs text-red-400 text-center mt-2">
                Something went wrong. Try emailing me directly at mbanefonnoli@yahoo.com
              </p>
            )}
          </motion.form>

        </div>
      </div>
    </section>
  )
}
