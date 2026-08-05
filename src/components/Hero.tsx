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

/** Mono key/value card on the right — reads as a spec sheet, not a bio. */
const spec = [
  { key: 'role', value: site.role },
  { key: 'company', value: site.company },
  { key: 'based', value: site.location },
  { key: 'focus', value: 'Enterprise · Fintech · Applied AI' },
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
      {/* Background: engineering grid + a single accent bloom */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-bloom" aria-hidden="true" />

      <div className="container-page relative z-10 w-full py-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          {/* ── Left: the statement ── */}
          <div>
            <motion.div {...rise(0)} className="flex items-center gap-3">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
              </span>
              <span className="mono-label">
                {currentRole.role} · {currentRole.company}
              </span>
            </motion.div>

            <motion.div {...rise(0.06)} className="mt-8">
              <div className="relative h-8">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={greetings[index].lang}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-0 font-mono text-lg text-zinc-500 dark:text-zinc-400"
                    lang={greetings[index].lang}
                  >
                    {greetings[index].text}.
                  </motion.span>
                </AnimatePresence>
              </div>

              <h1 className="mt-3 font-display text-[clamp(2.75rem,8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
                I&apos;m {site.name.split(' ')[0]}
                <span className="text-primary-500">.</span>
              </h1>
            </motion.div>

            <motion.p
              {...rise(0.12)}
              className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {site.intro}
            </motion.p>

            <motion.div {...rise(0.18)} className="mt-10 flex flex-wrap items-center gap-3">
              <button onClick={() => scrollTo('projects')} className="btn-primary">
                View selected work
                <FiArrowUpRight className="h-4 w-4" />
              </button>

              {hasResume && (
                <a
                  href={ASSETS.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Résumé
                  <FiDownload className="h-4 w-4" />
                </a>
              )}

              <div className="ml-1 flex items-center gap-1">
                {site.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full text-zinc-500 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    aria-label={label}
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: spec sheet ── */}
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="surface relative rounded-2xl p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          >
            <span
              className="absolute -top-px left-7 right-7 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent"
              aria-hidden="true"
            />

            <p className="mono-label">Currently</p>

            <dl className="mt-6 space-y-4">
              {spec.map((row) => (
                <div key={row.key} className="flex items-baseline gap-4">
                  <dt className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-label text-zinc-400 dark:text-zinc-500">
                    {row.key}
                  </dt>
                  <dd className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rule my-7" />

            <dl className="grid grid-cols-3 gap-4">
              {site.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-xl font-semibold tracking-tight">
                      {stat.value}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] leading-snug text-zinc-500 dark:text-zinc-400">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>

      <button
        onClick={() => scrollTo('experience')}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-label text-zinc-400 transition-colors hover:text-primary-700 dark:text-zinc-500 dark:hover:text-primary-400 sm:flex"
      >
        Scroll
        <FiArrowDown className="h-3 w-3 motion-safe:animate-bounce" />
      </button>
    </section>
  )
}
