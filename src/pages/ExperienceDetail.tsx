import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiGlobe,
  FiMapPin,
  FiStar,
  FiUsers,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { ASSETS, useAsset } from '../lib/assets'
import { work } from '../data/work'

interface PageSection {
  id: string
  label: string
  icon: IconType
}

const ALL_SECTIONS: PageSection[] = [
  { id: 'overview', label: 'Overview', icon: FiBriefcase },
  { id: 'achievements', label: 'Achievements', icon: FiCheckCircle },
  { id: 'projects', label: 'Projects', icon: FiCode },
  { id: 'teams', label: 'Teams', icon: FiUsers },
  { id: 'clients', label: 'Clients', icon: FiGlobe },
]

export default function ExperienceDetail() {
  const { id } = useParams<{ id: string }>()
  const experience = work.find((entry) => entry.id === id)
  const [activeSection, setActiveSection] = useState('overview')
  const reduceMotion = useReducedMotion()

  const logoSrc = experience ? (experience.logo ?? ASSETS.companyLogo(experience.id)) : null
  const logoState = useAsset(logoSrc)

  // Memoised so the observer effect below does not tear down on every render.
  const availableSections = useMemo(
    () =>
      ALL_SECTIONS.filter((section) => {
        if (section.id === 'overview' || section.id === 'achievements') return true
        if (section.id === 'projects') return Boolean(experience?.projects?.length)
        if (section.id === 'teams') return Boolean(experience?.teams?.length)
        if (section.id === 'clients') return Boolean(experience?.clients?.length)
        return false
      }),
    [experience],
  )

  // Arriving from the timeline should start at the top of the new page.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    const observers = availableSections
      .map(({ id: sectionId }) => {
        const el = document.getElementById(sectionId)
        if (!el) return null

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(sectionId)
          },
          { rootMargin: '-80px 0px -55% 0px', threshold: 0 },
        )
        observer.observe(el)
        return observer
      })
      .filter((observer): observer is IntersectionObserver => observer !== null)

    return () => observers.forEach((observer) => observer.disconnect())
  }, [availableSections])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  if (!experience) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <p className="mono-label">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
            No such role
          </h1>
          <Link to="/" className="btn-outline mt-8">
            <FiArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </div>
      </div>
    )
  }

  const fade = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <div className="min-h-screen">
      {/* Back bar */}
      <div className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="container-page flex h-16 items-center">
          <Link
            to="/"
            className="group flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <FiArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Back to portfolio
          </Link>
        </div>
      </div>

      {/* Masthead */}
      <header className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-bloom" aria-hidden="true" />

        <div className="container-page relative z-10 py-16 md:py-24">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4">
              {logoState === 'present' && logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${experience.company} logo`}
                  className="h-12 w-12 rounded-xl object-contain"
                />
              ) : (
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white font-display text-base font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                  aria-hidden="true"
                >
                  {experience.company.charAt(0)}
                </span>
              )}
              <span className="mono-label">{experience.period}</span>
            </div>

            <h1 className="mt-7 max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
              {experience.role}
            </h1>

            <p className="mt-3 text-lg font-medium text-primary-700 dark:text-primary-400">
              {experience.website ? (
                <a
                  href={experience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {experience.company}
                </a>
              ) : (
                experience.company
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              {experience.location && (
                <span className="mono-label flex items-center gap-1.5">
                  <FiMapPin className="h-3 w-3" />
                  {experience.location}
                </span>
              )}
              {experience.projects && (
                <span className="mono-label">
                  {String(experience.projects.length).padStart(2, '0')} projects
                </span>
              )}
              {experience.clients && (
                <span className="mono-label">
                  {String(experience.clients.length).padStart(2, '0')} clients
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Body */}
      <div className="container-page py-16 md:py-24">
        <div className="lg:grid lg:grid-cols-[1fr_14rem] lg:gap-16">
          <div className="space-y-20">
            <section id="overview" className="scroll-mt-28">
              <motion.div {...fade()}>
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  Overview
                </h2>
                <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {experience.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {experience.tech.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </section>

            <section id="achievements" className="scroll-mt-28">
              <motion.div {...fade(0.05)}>
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  What I did
                </h2>
                <ul className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-2">
                  {experience.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-3.5 bg-white p-6 dark:bg-zinc-950"
                    >
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {achievement}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </section>

            {experience.projects && experience.projects.length > 0 && (
              <section id="projects" className="scroll-mt-28">
                <motion.div {...fade(0.05)}>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    Projects
                  </h2>
                  <div className="mt-7 space-y-4">
                    {experience.projects.map((project, index) => (
                      <motion.article
                        key={project.name}
                        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(index, 3) * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="surface rounded-2xl p-6 transition-colors duration-300 hover:border-primary-500/40 md:p-8"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="mono-label">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-lg font-semibold tracking-tight">
                            {project.name}
                          </h3>
                        </div>

                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span key={tech} className="tag-accent">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-6 space-y-2.5 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                            >
                              <FiStar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-500" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </motion.article>
                    ))}
                  </div>
                </motion.div>
              </section>
            )}

            <div className="grid gap-12 md:grid-cols-2">
              {experience.teams && experience.teams.length > 0 && (
                <section id="teams" className="scroll-mt-28">
                  <motion.div {...fade()}>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">
                      Teams
                    </h2>
                    <ul className="mt-7 space-y-3">
                      {experience.teams.map((team) => (
                        <li
                          key={team.name}
                          className="surface flex items-center justify-between gap-4 rounded-xl p-5"
                        >
                          <div>
                            <p className="text-sm font-medium">{team.name}</p>
                            <p className="mono-label mt-1">{team.role}</p>
                          </div>
                          <span className="mono-label shrink-0">
                            {String(team.size).padStart(2, '0')} people
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </section>
              )}

              {experience.clients && experience.clients.length > 0 && (
                <section id="clients" className="scroll-mt-28">
                  <motion.div {...fade(0.05)}>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">
                      Clients
                    </h2>
                    <ul className="mt-7 space-y-3">
                      {experience.clients.map((client) => (
                        <li
                          key={client.name}
                          className="surface flex items-center justify-between gap-4 rounded-xl p-5"
                        >
                          <p className="text-sm font-medium">{client.name}</p>
                          <span className="mono-label shrink-0 text-right">
                            {client.industry}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </section>
              )}
            </div>
          </div>

          {/* Scroll-spy rail */}
          <nav className="hidden lg:block" aria-label="On this page">
            <div className="sticky top-28">
              <p className="mono-label">On this page</p>
              <ul className="mt-4 space-y-0.5">
                {availableSections.map(({ id: sectionId, label, icon: Icon }) => {
                  const isActive = activeSection === sectionId
                  return (
                    <li key={sectionId}>
                      <button
                        onClick={() => scrollToSection(sectionId)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left font-mono text-[11px] uppercase tracking-label transition-colors duration-300 ${
                          isActive
                            ? 'bg-primary-500/10 text-primary-700 dark:text-primary-300'
                            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isActive ? 'text-primary-500' : 'text-zinc-400 dark:text-zinc-600'
                          }`}
                        />
                        {label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile section pills */}
      <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 lg:hidden">
        <div className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white/90 px-2 py-1.5 shadow-lg backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/90">
          {availableSections.map(({ id: sectionId, label, icon: Icon }) => (
            <button
              key={sectionId}
              onClick={() => scrollToSection(sectionId)}
              aria-label={label}
              aria-current={activeSection === sectionId ? 'true' : undefined}
              className={`rounded-full p-2 transition-colors duration-300 ${
                activeSection === sectionId
                  ? 'bg-primary-500 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
