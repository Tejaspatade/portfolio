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
          <span className="sticker -rotate-3 bg-pop text-pop-on">404</span>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight">
            No such role
          </h1>
          <p className="mt-3 font-mono text-sm text-muted">
            cat: {id}: no such file or directory
          </p>
          <Link to="/" className="btn-outline mt-8" aria-label="Back to portfolio">
            <FiArrowLeft className="h-4 w-4" />
            cd ~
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
      <div className="sticky top-0 z-40 border-b-sticker bg-bg/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center">
          <Link
            to="/"
            className="btn-outline group px-3.5 py-2 text-xs shadow-sticker-sm"
            aria-label="Back to portfolio"
          >
            <FiArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            cd ..
          </Link>
        </div>
      </div>

      {/* Masthead */}
      <header className="relative overflow-hidden border-b-sticker">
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
                  className="flex h-12 w-12 -rotate-6 items-center justify-center rounded-xl border-sticker bg-pop font-display text-lg font-extrabold text-pop-on shadow-sticker-sm"
                  aria-hidden="true"
                >
                  {experience.company.charAt(0)}
                </span>
              )}
              <span className="mono-label">{experience.period}</span>
            </div>

            <h1 className="mt-7 max-w-3xl font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
              {experience.role}
            </h1>

            <p className="mt-3 font-mono text-lg font-medium text-accent-ink">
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
                <h2 className="font-display text-2xl font-extrabold tracking-tight">
                  Overview
                </h2>
                <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-muted">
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
                <h2 className="font-display text-2xl font-extrabold tracking-tight">
                  What I did
                </h2>
                <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                  {experience.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="card flex items-start gap-3.5 p-5 shadow-sticker-sm"
                    >
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                      <p className="text-sm leading-relaxed text-muted">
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
                  <h2 className="font-display text-2xl font-extrabold tracking-tight">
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
                        className="card card-hover p-6 md:p-8"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="index-chip">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-lg font-semibold tracking-tight">
                            {project.name}
                          </h3>
                        </div>

                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                          {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span key={tech} className="tag-accent">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-6 space-y-2.5 border-t border-hair pt-5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm text-muted"
                            >
                              <FiStar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ink" />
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
                    <h2 className="font-display text-2xl font-extrabold tracking-tight">
                      Teams
                    </h2>
                    <ul className="mt-7 space-y-3">
                      {experience.teams.map((team) => (
                        <li
                          key={team.name}
                          className="card flex items-center justify-between gap-4 rounded-xl p-5 shadow-sticker-sm"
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
                    <h2 className="font-display text-2xl font-extrabold tracking-tight">
                      Clients
                    </h2>
                    <ul className="mt-7 space-y-3">
                      {experience.clients.map((client) => (
                        <li
                          key={client.name}
                          className="card rounded-xl p-5 shadow-sticker-sm"
                        >
                          {/* Stacked, like the team cards: sector labels are
                              long and would overflow a side-by-side row. */}
                          <p className="text-sm font-medium">{client.name}</p>
                          <p className="mono-label mt-1">{client.industry}</p>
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
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left font-mono text-xs transition-colors duration-300 ${
                          isActive
                            ? 'border-sticker bg-pop text-pop-on shadow-sticker-sm'
                            : 'border-sticker border-transparent text-muted hover:text-ink'
                        }`}
                      >
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isActive ? 'text-pop-on' : 'text-faint'
                          }`}
                        />
                        #{label.toLowerCase()}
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
        <div className="flex items-center gap-1 rounded-2xl border-sticker bg-surface px-2 py-1.5 shadow-sticker">
          {availableSections.map(({ id: sectionId, label, icon: Icon }) => (
            <button
              key={sectionId}
              onClick={() => scrollToSection(sectionId)}
              aria-label={label}
              aria-current={activeSection === sectionId ? 'true' : undefined}
              className={`rounded-lg p-2 transition-colors duration-300 ${
                activeSection === sectionId
                  ? 'bg-accent text-accent-on'
                  : 'text-faint hover:text-ink'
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
