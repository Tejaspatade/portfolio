import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import Section from './Section'
import { ASSETS, useAsset } from '../lib/assets'
import { work } from '../data/work'
import { education } from '../data/education'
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
        className="h-12 w-12 rounded-xl object-contain"
        loading="lazy"
      />
    )
  }

  return (
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 font-display text-base font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
      aria-hidden="true"
    >
      {experience.company.charAt(0)}
    </span>
  )
}

function RoleCard({ experience, index }: { experience: ExperienceType; index: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-6 md:grid-cols-[10rem_1fr] md:gap-10"
    >
      {/* Period rail */}
      <div className="md:pt-1">
        <span className="mono-label">{experience.period}</span>
      </div>

      {/* The whole card is one link: real href, keyboard reachable,
          openable in a new tab. */}
      <Link
        to={`/experience/${experience.id}`}
        className="group relative block rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-500 ease-smooth hover:-translate-y-0.5 hover:border-primary-500/50 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.18)] dark:border-zinc-800 dark:bg-zinc-900 md:p-8"
      >
        <div className="flex items-start gap-5">
          <CompanyMark experience={experience} />

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {experience.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary-700 dark:text-primary-400">
                  {experience.company}
                </p>
              </div>

              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-400 transition-all duration-500 ease-smooth group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-zinc-950 dark:border-zinc-700">
                <FiArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {experience.location && (
              <p className="mono-label mt-3 flex items-center gap-1.5">
                <FiMapPin className="h-3 w-3" />
                {experience.location}
              </p>
            )}
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {experience.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {experience.tech.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Counts double as a preview of what the detail page holds */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-200 pt-5 dark:border-zinc-800">
          {experience.clients && (
            <span className="mono-label">
              <span className="text-zinc-900 dark:text-white">
                {String(experience.clients.length).padStart(2, '0')}
              </span>{' '}
              clients
            </span>
          )}
          {experience.projects && (
            <span className="mono-label">
              <span className="text-zinc-900 dark:text-white">
                {String(experience.projects.length).padStart(2, '0')}
              </span>{' '}
              projects
            </span>
          )}
          <span className="mono-label ml-auto text-primary-700 transition-colors dark:text-primary-400">
            Read the detail →
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <Section
      id="experience"
      index="01"
      label="Work"
      title="Where I've shipped"
      intro="Production engagements across enterprise HR, banking, financial services and construction software — plus the applied-AI work that runs alongside them."
    >
      <div className="space-y-12">
        {work.map((experience, index) => (
          <RoleCard key={experience.id} experience={experience} index={index} />
        ))}
      </div>

      {/* Education — compact, deliberately lighter than a role */}
      <div className="mt-20">
        <div className="mb-8 flex items-center gap-4">
          <span className="mono-label">Education</span>
          <span className="rule flex-1" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="surface-muted rounded-2xl p-6"
            >
              <span className="mono-label">{item.period}</span>
              <h4 className="mt-3 font-display text-lg font-semibold tracking-tight">
                {item.degree}
              </h4>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{item.school}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.focus.map((focus) => (
                  <span key={focus} className="tag">
                    {focus}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  )
}
