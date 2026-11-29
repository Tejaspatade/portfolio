import { motion, useReducedMotion } from 'framer-motion'
import Section from './Section'
import { ASSETS, useAsset } from '../lib/assets'
import { site } from '../data/site'

/**
 * Three things worth knowing, as numbered entries rather than colour-coded
 * cards — the accent stays reserved for interactive states.
 */
const principles = [
  {
    index: '01',
    title: 'Cross-stack by necessity',
    body: 'Agency work means the stack changes with the engagement. I have shipped in Angular, React, Stencil, Java, .NET, C++ and Python — and the useful skill turned out to be getting productive in an unfamiliar codebase quickly.',
  },
  {
    index: '02',
    title: 'Applied AI, not AI theatre',
    body: 'My AI work is retrieval pipelines, embeddings and the data analysis around them — built to answer whether an approach actually holds up before it reaches a client roadmap.',
  },
  {
    index: '03',
    title: 'Close to the delivery',
    body: 'I am usually the engineer running the demo and the debugging session. Being the person who has to explain the feature changes how you build it.',
  },
]

/** Portrait from public/profile.jpg, with a typographic fallback until it exists. */
function Portrait() {
  const state = useAsset(ASSETS.profile)

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
      {state === 'present' ? (
        <img
          src={ASSETS.profile}
          alt={site.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-grid">
          <span
            className="font-display text-7xl font-semibold text-zinc-300 dark:text-zinc-700"
            aria-hidden="true"
          >
            {site.initials}
          </span>
        </div>
      )}

      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent"
        aria-hidden="true"
      />
    </div>
  )
}

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <Section
      id="about"
      index="04"
      label="About"
      title="A short version"
      muted
    >
      <div className="grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
          <p className="mono-label mt-5">
            {site.role} · {site.location}
          </p>
        </motion.div>

        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-5 text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400"
          >
            <p>
              I&apos;m a software engineer at{' '}
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Byteridge
              </span>
              , where since 2024 I&apos;ve built production enterprise, fintech and
              AI-integrated applications — across frontend, backend, desktop and
              applied-AI systems, for clients ranging from a global payroll provider
              and a major Indian bank to a US lender and a construction software
              vendor.
            </p>
            <p>
              What keeps the work interesting is the range: a payroll platform under
              compliance constraints and a retrieval pipeline over enterprise
              documents ask for very different instincts. Lately most of my curiosity
              has gone towards the applied-AI side — RAG pipelines, embeddings and
              the analysis needed to tell whether any of it is actually working.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
            {principles.map((principle, index) => (
              <motion.article
                key={principle.index}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: 0.12 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex gap-5 bg-white p-6 transition-colors duration-300 hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900 md:gap-7 md:p-7"
              >
                <span className="mono-label shrink-0 pt-1 transition-colors duration-300 group-hover:text-primary-700 dark:group-hover:text-primary-400">
                  {principle.index}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {principle.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
