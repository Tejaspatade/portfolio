import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { SectionId } from '../types'

interface SectionProps {
  id: SectionId
  /** Two-digit marker rendered before the label, e.g. '01'. */
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  /** Tinted band, used to alternate rhythm down the page. */
  muted?: boolean
  className?: string
}

/** "Selected work" → "~/selected-work": section labels read as paths. */
const toPath = (label: string) => `~/${label.toLowerCase().replace(/\s+/g, '-')}`

/**
 * Shared section shell: index sticker, path-style label, display heading,
 * optional intro. Left-aligned by design — a centred badge/title/subtitle stack
 * repeated six times is what makes portfolios read as templates.
 */
export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  muted = false,
  className = '',
}: SectionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id={id}
      className={`scroll-mt-24 py-24 md:py-32 ${
        muted ? 'bg-band' : ''
      } ${className}`}
    >
      <div className="container-page">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="index-chip">{index}</span>
            <span className="font-mono text-sm text-muted">
              <span className="sr-only">{label}</span>
              <span aria-hidden="true">{toPath(label)}</span>
            </span>
          </div>

          <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
            {title}
          </h2>

          {intro && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </motion.header>

        {children}
      </div>
    </section>
  )
}
