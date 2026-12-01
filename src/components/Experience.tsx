import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import Section from './Section'
import CareerMap from './CareerMap'
import { ASSETS, useAsset } from '../lib/assets'
import { work } from '../data/work'
import type { Experience as ExperienceType } from '../types'

/** Company mark from public/logos/<id>.svg, falling back to a monogram tile. */
function CompanyMark({ experience }: { experience: ExperienceType }) {
  const src = experience.logo ?? ASSETS.companyLogo(experience.id)
  const state = useAsset(src)

  if (state === 'present') {
    return (
      <img
        src={src}
        alt={`${experience.company} logo`}
        className="h-11 w-11 rounded-xl object-contain"
        loading="lazy"
      />
    )
  }

  return (
    <span
      className="flex h-11 w-11 shrink-0 -rotate-6 items-center justify-center rounded-xl border-sticker bg-pop font-display text-lg font-extrabold text-pop-on shadow-sticker-sm"
      aria-hidden="true"
    >
      {experience.company.charAt(0)}
    </span>
  )
}

/**
 * One tab per client engagement: a single employer with several clients reads
 * better as tabs than as one long card. Follows the WAI-ARIA tabs pattern,
 * so arrow keys, Home and End move between tabs.
 */
function EngagementTabs({ role }: { role: ExperienceType }) {
  const engagements = role.projects ?? []
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reduceMotion = useReducedMotion()

  const select = (i: number) => {
    const next = (i + engagements.length) % engagements.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const moves: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: engagements.length - 1,
    }
    if (e.key in moves) {
      e.preventDefault()
      select(moves[e.key])
    }
  }

  const current = engagements[active]
  if (!current) return null

  return (
    <div className="grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
      <div
        role="tablist"
        aria-label="Client engagements"
        aria-orientation="vertical"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 md:mx-0 md:flex-col md:overflow-visible md:px-0 md:pb-0"
      >
        {engagements.map((engagement, i) => {
          const selected = i === active
          return (
            <button
              key={engagement.tab}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              role="tab"
              id={`engagement-tab-${i}`}
              aria-selected={selected}
              aria-controls="engagement-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 rounded-xl border-sticker px-4 py-2.5 text-left font-mono text-[13px] transition-all duration-200 ease-smooth ${
                selected
                  ? '-rotate-1 bg-pop text-pop-on shadow-sticker-sm'
                  : 'border-transparent text-muted hover:border-hair hover:text-ink'
              }`}
            >
              {engagement.tab}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id="engagement-panel"
        aria-labelledby={`engagement-tab-${active}`}
        tabIndex={0}
        className="card min-h-[24rem] p-6 md:p-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.tab}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">
              {current.name}
            </h3>
            <p className="mt-2 font-mono text-sm">
              <span className="text-ink">{role.role}</span>
              <span className="text-accent-ink"> @ {role.company}</span>
            </p>
            <p className="mono-label mt-2">
              for {current.client}
              {current.period && ` · ${current.period}`}
            </p>

            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              {current.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {current.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="mt-px text-accent" aria-hidden="true">
                    ▸
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {current.tech.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Where I've shipped"
      intro="Production engagements across enterprise HR, banking, financial services and construction software, plus the applied-AI work that runs alongside them."
    >
      {work.map((role) => (
        <motion.div
          key={role.id}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Role header: who, where, when, with a link to the full write-up */}
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <CompanyMark experience={role} />
            <div className="min-w-0">
              <p className="font-display text-lg font-bold tracking-tight">
                {role.role} <span className="text-accent-ink">@ {role.company}</span>
              </p>
              <p className="mono-label mt-1 flex flex-wrap items-center gap-x-2">
                <span>{role.period}</span>
                {role.location && (
                  <span className="flex items-center gap-1">
                    · <FiMapPin className="h-3 w-3" aria-hidden="true" /> {role.location}
                  </span>
                )}
              </p>
            </div>
            <Link
              to={`/experience/${role.id}`}
              className="btn-outline ml-auto px-3.5 py-2 text-xs shadow-sticker-sm"
              aria-label={`Read the full ${role.company} write-up`}
            >
              ./read-more
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <EngagementTabs role={role} />
        </motion.div>
      ))}

      <CareerMap />
    </Section>
  )
}
