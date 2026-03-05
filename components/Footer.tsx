export default function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-white/5">
      <div className="section-container py-8">
        <p className="font-mono text-xs text-[var(--color-muted)] text-center tracking-wide">
          © 2025 Nnoli Mbanefo Nnaemeka{' '}
          <span className="text-white/10 mx-2">·</span>
          <span className="text-[var(--color-off-white)]">Engineer.</span>{' '}
          Builder.{' '}
          <span className="text-[var(--color-accent)]">AI-powered.</span>
        </p>
      </div>
    </footer>
  )
}
