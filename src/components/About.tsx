import { motion, useReducedMotion } from 'framer-motion'
import Section from './Section'
import { ASSETS, useAsset } from '../lib/assets'
import { site } from '../data/site'

/** Portrait from public/profile.jpg, with a typographic fallback until it exists. */
function Portrait() {
  const state = useAsset(ASSETS.profile)

  return (
    <div className="card relative aspect-[4/5] -rotate-2 overflow-hidden p-3 pb-12 transition-transform duration-300 ease-bounce hover:rotate-0">
      {state === 'present' ? (
        <img
          src={ASSETS.profile}
          alt={site.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-lg border-sticker object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center rounded-lg border-sticker bg-raised">
          <span
            className="font-display text-7xl font-extrabold text-faint/50"
            aria-hidden="true"
          >
            {site.initials}
          </span>
        </div>
      )}

      {/* Polaroid caption strip */}
      <span
        className="absolute inset-x-0 bottom-3 text-center font-hand text-xl text-muted"
        aria-hidden="true"
      >
        that&apos;s me!
      </span>
    </div>
  )
}

export default function About() {
  const reduceMotion = useReducedMotion()

  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <Section id="about" index="01" label="About" title="About me" muted>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_19rem] lg:gap-16">
        <motion.div
          {...rise()}
          className="max-w-2xl space-y-5 text-[17px] leading-relaxed text-muted"
        >
          <p>
            I&apos;m currently a <span className="font-semibold text-ink">Software Engineer</span>{' '}
            at{' '}
            <a
              href="https://byteridge.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-semibold text-accent-ink"
            >
              Byteridge
            </a>
            , where since 2024 I&apos;ve built production enterprise, fintech and AI-integrated
            applications for clients ranging from a global payroll provider and a major Indian
            bank to a US lender and a construction software vendor. Lately most of my curiosity
            has gone towards applied AI: RAG pipelines, embeddings and the analysis that tells
            you whether any of it is actually working.
          </p>

          <p>Here&apos;s what I&apos;ve been working with lately:</p>

          <ul className="grid max-w-md grid-cols-2 gap-x-6 gap-y-2 font-mono text-sm text-ink">
            {site.techHighlights.map((tech, i) => (
              <motion.li
                key={tech}
                {...rise(0.05 + i * 0.04)}
                className="flex items-center gap-2"
              >
                <span className="text-accent" aria-hidden="true">
                  ▸
                </span>
                {tech}
              </motion.li>
            ))}
          </ul>

          <p>{site.personalLine}</p>
        </motion.div>

        <motion.div {...rise(0.1)} className="mx-auto w-full max-w-[19rem]">
          <Portrait />
          <p className="mono-label mt-5 text-center">
            {site.role} · {site.location}
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
