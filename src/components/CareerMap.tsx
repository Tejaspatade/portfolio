import { motion, useReducedMotion } from 'framer-motion'
import { FiCheck, FiLock, FiPlay } from 'react-icons/fi'
import { education } from '../data/education'
import { work } from '../data/work'

type Status = 'cleared' | 'current'

interface Level {
  key: string
  title: string
  place: string
  period: string
  tags: string[]
  status: Status
}

/**
 * Education and roles as levels of a game, oldest first. Built from the data
 * files so it never drifts from the rest of the site. The first role in
 * work.ts is the one currently "playing"; anything older is cleared.
 */
const levels: Level[] = [
  ...[...education].reverse().map((item) => ({
    key: item.id,
    title: item.degree,
    place: item.school,
    period: item.period,
    tags: item.focus.slice(0, 3),
    status: 'cleared' as const,
  })),
  ...[...work].reverse().map((role, i, all) => ({
    key: role.id,
    title: role.role,
    place: role.company,
    period: role.period,
    tags: role.tech.slice(0, 3),
    status: (i === all.length - 1 ? 'current' : 'cleared') as Status,
  })),
]

const statusChip: Record<Status, { label: string; className: string; icon: typeof FiCheck }> = {
  cleared: { label: 'cleared', className: 'bg-fresh text-fresh-on', icon: FiCheck },
  current: { label: 'now playing', className: 'bg-accent text-accent-on', icon: FiPlay },
}

const scrollToContact = () =>
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

export default function CareerMap() {
  const reduceMotion = useReducedMotion()

  const rise = (i: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <div className="mt-20">
      <div className="mb-8 flex items-center gap-4">
        <span className="font-mono text-sm text-muted">~/career-map</span>
        <span className="rule flex-1" />
      </div>

      <ol className="relative grid gap-6 md:grid-cols-4 md:gap-5">
        {/* The dashed track the tokens sit on: vertical on mobile, horizontal from md */}
        <span
          className="absolute bottom-0 left-[1.3rem] top-0 border-l-[3px] border-dashed border-line/40 md:bottom-auto md:left-6 md:right-6 md:top-[1.3rem] md:border-l-0 md:border-t-[3px]"
          aria-hidden="true"
        />

        {levels.map((level, i) => {
          const chip = statusChip[level.status]
          const current = level.status === 'current'
          return (
            <motion.li key={level.key} {...rise(i)} className="relative flex gap-4 md:flex-col">
              <span
                className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-sticker font-mono text-xs font-medium shadow-sticker-sm ${
                  current ? 'bg-accent text-accent-on' : 'bg-pop text-pop-on'
                }`}
                aria-hidden="true"
              >
                {current && (
                  <span className="absolute inset-0 rounded-xl bg-accent opacity-60 motion-safe:animate-ping" />
                )}
                <span className="relative">{i + 1}</span>
              </span>

              <div
                className={`card min-w-0 flex-1 p-5 ${current ? 'shadow-sticker-lg md:-rotate-1' : ''}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-accent-ink">
                    LVL {i + 1}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-md border-[1.5px] border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-label ${chip.className}`}
                  >
                    <chip.icon className="h-2.5 w-2.5" aria-hidden="true" />
                    {chip.label}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold leading-snug tracking-tight">
                  {level.title}
                </h4>
                <p className="mt-1 text-sm text-muted">{level.place}</p>
                <p className="mono-label mt-2">{level.period}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {level.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          )
        })}

        {/* The next level is the job hunt: locked until someone presses start */}
        <motion.li {...rise(levels.length)} className="relative flex gap-4 md:flex-col">
          <span
            className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-sticker border-dashed bg-surface text-faint"
            aria-hidden="true"
          >
            <FiLock className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1 rounded-2xl border-sticker border-dashed bg-raised p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-medium text-faint">
                LVL {levels.length + 1}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border-[1.5px] border-dashed border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-label text-muted">
                <FiLock className="h-2.5 w-2.5" aria-hidden="true" />
                locked
              </span>
            </div>
            <h4 className="mt-3 font-display text-base font-bold leading-snug tracking-tight">
              ??? <span className="text-muted">Your team, maybe?</span>
            </h4>
            <p className="mt-1 font-mono text-sm text-muted">
              loading next level<span className="ml-0.5 animate-blink">▍</span>
            </p>
            <button
              onClick={scrollToContact}
              className="btn-pop mt-4 px-3.5 py-2 text-xs shadow-sticker-sm"
              aria-label="Get in touch about a role"
            >
              ./press-start
            </button>
          </div>
        </motion.li>
      </ol>
    </div>
  )
}
