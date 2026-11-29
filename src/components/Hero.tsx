import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowDown, FiArrowUpRight, FiDownload } from 'react-icons/fi'
import { ASSETS, useAsset } from '../lib/assets'
import { site } from '../data/site'
import { work } from '../data/work'
import type { SectionId } from '../types'

const greetings = [
  { lang: 'en', text: 'hi' },
  { lang: 'hi', text: 'namaste' },
  { lang: 'de', text: 'hallo' },
]

/** Rendered as a tiny JSON file in a terminal window — a spec sheet, not a bio. */
const spec = [
  { key: 'role', value: site.role },
  { key: 'company', value: site.company },
  { key: 'based', value: site.location },
  { key: 'focus', value: 'enterprise · fintech · applied AI' },
]

const scrollTo = (id: SectionId) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const hasResume = useAsset(ASSETS.resume) === 'present'
  const currentRole = work[0]

  useEffect(() => {
    if (reduceMotion) return
    const interval = setInterval(
      () => setIndex((i) => (i + 1) % greetings.length),
      2600,
    )
    return () => clearInterval(interval)
  }, [reduceMotion])

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* Background: graph paper (light) / dot grid (dark) + colour blooms */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-bloom" aria-hidden="true" />

      <div className="container-page relative z-10 w-full py-16">
        <div className="grid items-center gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          {/* ── Left: the statement ── */}
          <div>
            <motion.div {...rise(0)} className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-fresh opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-line bg-fresh" />
              </span>
              <span className="font-mono text-xs text-muted">
                {currentRole.role} @ {currentRole.company}
              </span>
            </motion.div>

            <motion.div {...rise(0.06)} className="mt-8">
              <div className="relative h-9">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={greetings[index].lang}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="greeting absolute left-0 top-0"
                    lang={greetings[index].lang}
                  >
                    {greetings[index].text}
                  </motion.span>
                </AnimatePresence>
              </div>

              <h1 className="mt-3 font-display text-[clamp(3rem,9vw,5.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
                I&apos;m{' '}
                <span className="name-mark">
                  {site.name.split(' ')[0]}
                  <svg
                    className="scribble"
                    viewBox="0 0 200 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 12 C 40 4, 80 16, 120 8 S 180 6, 197 11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      pathLength={1}
                    />
                  </svg>
                </span>
                <span className="text-accent">.</span>
              </h1>
            </motion.div>

            <motion.p
              {...rise(0.12)}
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
            >
              {site.intro}
            </motion.p>

            <motion.div {...rise(0.18)} className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary"
                aria-label="View selected work"
              >
                ./see-work
                <FiArrowUpRight className="h-4 w-4" />
              </button>

              {hasResume && (
                <a
                  href={ASSETS.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  aria-label="Résumé (PDF)"
                >
                  open resume.pdf
                  <FiDownload className="h-4 w-4" />
                </a>
              )}

              <div className="ml-1 flex items-center gap-2">
                {site.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn h-11 w-11"
                    aria-label={label}
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: terminal window ── */}
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="card relative shadow-sticker-lg"
          >
            {/* Stickers — they overhang the window on purpose */}
            <span className="sticker absolute -right-3 -top-4 z-10 rotate-6 bg-fresh text-fresh-on">
              based in hyd ✦
            </span>
            <span className="sticker absolute -bottom-4 -left-4 z-10 -rotate-6 bg-accent text-accent-on">
              ships to prod
            </span>

            {/* Title bar */}
            <div className="flex items-center gap-2 border-b-sticker px-5 py-3">
              <span className="h-3 w-3 rounded-full border border-line bg-accent" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full border border-line bg-pop" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full border border-line bg-fresh" aria-hidden="true" />
              <span className="ml-3 font-mono text-[11px] text-faint">~/tejas/now.json</span>
            </div>

            <div className="p-6 md:p-7">
              <dl className="space-y-2.5 font-mono text-[13px] leading-relaxed">
                <div className="text-faint" aria-hidden="true">{'{'}</div>
                {spec.map((row, i) => (
                  <div key={row.key} className="flex flex-wrap gap-x-2 pl-4">
                    <dt className="text-accent-ink">&quot;{row.key}&quot;:</dt>
                    <dd className="text-ink">
                      &quot;{row.value}&quot;
                      {i < spec.length - 1 && <span className="text-faint">,</span>}
                    </dd>
                  </div>
                ))}
                <div className="text-faint" aria-hidden="true">{'}'}</div>
              </dl>

              <div className="rule my-6" />

              <dl className="grid grid-cols-3 gap-4">
                {site.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-display text-xl font-extrabold tracking-tight">
                        {stat.value}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] leading-snug text-muted">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>

      <button
        onClick={() => scrollTo('experience')}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] text-faint transition-colors hover:text-accent-ink sm:flex"
        aria-label="Scroll to work"
      >
        scroll
        <FiArrowDown className="h-3 w-3 motion-safe:animate-bounce" />
      </button>
    </section>
  )
}
