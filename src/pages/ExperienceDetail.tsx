import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowLeft, HiBriefcase, HiLocationMarker, HiGlobe, HiUserGroup, HiStar, HiCode, HiChip, HiBadgeCheck } from 'react-icons/hi'
import type { Experience as ExperienceType } from '../types'

const experiences: ExperienceType[] = [
  {
    id: 'tech-corp',
    company: 'Tech Corp',
    role: 'Senior Full-Stack Developer',
    period: '2023 — Present',
    location: 'San Francisco, CA',
    description:
      'Leading development of microservices architecture serving 1M+ users. Mentoring junior developers and establishing CI/CD pipelines across multiple teams.',
    achievements: [
      'Architected and deployed a microservices platform reducing deployment time by 70%',
      'Led a team of 8 engineers across 3 cross-functional squads',
      'Delivered 15+ client projects on time with 99.9% uptime',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Kubernetes'],
    projects: [
      {
        name: 'Payment Gateway Integration',
        description: 'Built a scalable payment processing system handling 50K+ transactions daily with Stripe and PayPal integration.',
        tech: ['Node.js', 'Stripe', 'Redis', 'PostgreSQL'],
        highlights: ['Reduced payment failures by 40%', 'Implemented idempotency keys', 'Built real-time fraud detection'],
      },
      {
        name: 'Internal Developer Portal',
        description: 'Created a self-service portal for developers to provision infrastructure, manage deployments, and monitor services.',
        tech: ['React', 'TypeScript', 'Go', 'Docker', 'Kubernetes'],
        highlights: ['Adopted by 200+ engineers', 'Reduced onboarding time from 2 weeks to 2 days', 'Integrated with 12 internal tools'],
      },
      {
        name: 'Real-Time Analytics Dashboard',
        description: 'Designed and built a real-time analytics platform for business metrics, user behavior, and system health monitoring.',
        tech: ['React', 'D3.js', 'WebSocket', 'TimescaleDB'],
        highlights: ['Processed 1M+ events per minute', 'Sub-100ms query latency', 'Interactive drill-down reports'],
      },
    ],
    teams: [
      { name: 'Platform Engineering', size: 8, role: 'Tech Lead' },
      { name: 'Payments Squad', size: 5, role: 'Engineering Lead' },
      { name: 'DevOps Chapter', size: 12, role: 'Member' },
    ],
    clients: [
      { name: 'FinCorp International', industry: 'Finance' },
      { name: 'RetailMax', industry: 'E-Commerce' },
      { name: 'HealthFirst', industry: 'Healthcare' },
    ],
  },
  {
    id: 'startup-xyz',
    company: 'StartupXYZ',
    role: 'Full-Stack Developer',
    period: '2021 — 2023',
    location: 'Austin, TX',
    description:
      'Built and shipped the core product from MVP to production. Worked across the entire stack with a small agile team of 6.',
    achievements: [
      'Built the MVP in 3 months, securing $2M seed funding',
      'Scaled the platform from 0 to 50K users in 6 months',
      'Implemented CI/CD pipeline reducing release cycle from 2 weeks to daily',
    ],
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'GraphQL', 'AWS', 'Terraform'],
    projects: [
      {
        name: 'Core SaaS Platform',
        description: 'Built the main product from scratch — a collaborative workspace platform with real-time editing, file sharing, and team management.',
        tech: ['Next.js', 'TypeScript', 'GraphQL', 'MongoDB'],
        highlights: ['50K active users', 'Real-time collaborative editing', 'Role-based access control'],
      },
      {
        name: 'Mobile API Layer',
        description: 'Designed and built a GraphQL API layer powering the mobile app with offline support and real-time sync.',
        tech: ['GraphQL', 'Node.js', 'Redis', 'MongoDB'],
        highlights: ['Sub-200ms response times', 'Offline-first architecture', 'Automatic conflict resolution'],
      },
    ],
    teams: [
      { name: 'Core Product Team', size: 6, role: 'Full Stack Developer' },
      { name: 'Infrastructure', size: 2, role: 'Co-lead' },
    ],
    clients: [
      { name: 'DesignStudio Pro', industry: 'Design' },
      { name: 'EduLearn Inc', industry: 'Education' },
    ],
  },
  {
    id: 'web-agency',
    company: 'Web Agency Co.',
    role: 'Frontend Developer',
    period: '2019 — 2021',
    location: 'New York, NY',
    description:
      'Developed responsive web applications for diverse clients using React and modern CSS frameworks. Collaborated with design teams to deliver pixel-perfect implementations.',
    achievements: [
      'Delivered 25+ client projects across various industries',
      'Built a reusable component library used across all agency projects',
      'Mentored 3 junior developers through onboarding program',
    ],
    tech: ['React', 'JavaScript', 'Sass', 'WordPress', 'Figma'],
    projects: [
      {
        name: 'E-Commerce Redesign',
        description: 'Led frontend redesign for a major retail client, rebuilding the entire storefront with React and implementing a headless CMS.',
        tech: ['React', 'Next.js', 'Shopify', 'Tailwind CSS'],
        highlights: ['30% increase in conversion rate', '50% improvement in Lighthouse score', 'Responsive across 10+ device types'],
      },
      {
        name: 'Corporate Website Suite',
        description: 'Developed a suite of marketing websites and landing pages for a Fortune 500 client, maintaining brand consistency across properties.',
        tech: ['React', 'Sass', 'Framer Motion', 'Contentful'],
        highlights: ['Consistent design system across 5 sites', 'Interactive animations and transitions', 'SEO-optimized with 95+ PageSpeed score'],
      },
    ],
    teams: [
      { name: 'Frontend Team', size: 8, role: 'Frontend Developer' },
      { name: 'Design Team', size: 4, role: 'Cross-functional Collaborator' },
    ],
    clients: [
      { name: 'MegaRetail Corp', industry: 'Retail' },
      { name: 'GlobalBank', industry: 'Finance' },
      { name: 'TechStart', industry: 'Technology' },
    ],
  },
]

interface Section {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const sections: Section[] = [
  { id: 'overview', label: 'Overview', icon: HiBriefcase },
  { id: 'achievements', label: 'Achievements', icon: HiBadgeCheck },
  { id: 'projects', label: 'Projects', icon: HiCode },
  { id: 'teams', label: 'Teams', icon: HiUserGroup },
  { id: 'clients', label: 'Clients', icon: HiGlobe },
]

export default function ExperienceDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const exp = experiences.find((e) => e.id === id)
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const observers = sections.map(({ id: sectionId }) => {
      const el = document.getElementById(sectionId)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(sectionId)
        },
        { rootMargin: '-80px 0px -50% 0px', threshold: 0 }
      )
      observer.observe(el)
      return observer
    })

    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!exp) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Experience not found</h2>
          <button onClick={() => navigate('/')} className="text-primary-600 dark:text-primary-400 hover:underline">
            Go back home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Back navigation */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <HiArrowLeft size={16} />
            Back to Portfolio
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-900 dark:to-primary-950/30" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
              <HiBriefcase className="w-3.5 h-3.5" />
              {exp.period}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-2">
              {exp.role}
            </h1>
            <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-1">
              {exp.company}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400">
              {exp.location && (
                <span className="flex items-center gap-1.5">
                  <HiLocationMarker className="w-4 h-4" />
                  {exp.location}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <HiUserGroup className="w-4 h-4" />
                {exp.teams.reduce((sum, t) => sum + t.size, 0)} team members
              </span>
              <span className="flex items-center gap-1.5">
                <HiChip className="w-4 h-4" />
                {exp.projects.length} projects
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content with scroll-spy sidebar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-10">
          {/* Main content */}
          <div className="space-y-16">
            {/* Overview */}
            <section id="overview">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Overview</h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-4xl">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t) => (
                    <span key={t} className="px-3 py-1.5 text-sm font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Achievements */}
            <section id="achievements">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Key Achievements</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {exp.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                    >
                      <HiBadgeCheck className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-600 dark:text-slate-300">{achievement}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Projects */}
            <section id="projects">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <HiCode className="w-6 h-6 text-primary-500" />
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Projects</h2>
                </div>
                <div className="space-y-6">
                  {exp.projects.map((project, i) => (
                    <motion.div
                      key={project.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">{project.name}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech.map((t) => (
                          <span key={t} className="px-2 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                      <ul className="space-y-1.5">
                        {project.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <HiStar className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* Teams & Clients */}
            <div className="grid md:grid-cols-2 gap-8">
              <section id="teams">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <HiUserGroup className="w-6 h-6 text-primary-500" />
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Teams</h2>
                  </div>
                  <div className="space-y-3">
                    {exp.teams.map((team) => (
                      <div
                        key={team.name}
                        className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{team.name}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{team.role}</p>
                        </div>
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-lg">
                          {team.size} members
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </section>

              <section id="clients">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <HiGlobe className="w-6 h-6 text-primary-500" />
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Clients</h2>
                  </div>
                  <div className="space-y-3">
                    {exp.clients.map((client) => (
                      <div
                        key={client.name}
                        className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                      >
                        <p className="font-medium text-slate-900 dark:text-white">{client.name}</p>
                        <span className="text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-lg">
                          {client.industry}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </section>
            </div>
          </div>

          {/* Scroll-spy sidebar — visible on lg+ */}
          <nav className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                On this page
              </p>
              {sections.map(({ id: sectionId, label, icon: Icon }) => {
                const isActive = activeSection === sectionId
                return (
                  <button
                    key={sectionId}
                    onClick={() => scrollToSection(sectionId)}
                    className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${
                      isActive ? 'text-primary-500' : 'text-slate-400 dark:text-slate-500'
                    }`} />
                    {label}
                  </button>
                )
              })}

              {/* Active indicator line */}
              <div className="relative h-1 mt-3">
                <div className="absolute left-0 right-0 top-0 h-px bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          </nav>

          {/* Mobile section indicator */}
          <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg rounded-full px-3 py-1.5 shadow-lg border border-slate-200 dark:border-slate-700">
              {sections.map(({ id: sectionId, icon: Icon }) => (
                <button
                  key={sectionId}
                  onClick={() => scrollToSection(sectionId)}
                  className={`p-1.5 rounded-full transition-all duration-200 ${
                    activeSection === sectionId
                      ? 'bg-primary-500 text-white shadow-sm'
                      : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
