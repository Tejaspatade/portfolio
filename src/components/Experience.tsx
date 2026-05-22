import { motion } from 'framer-motion'
import { HiBriefcase, HiArrowRight } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'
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

export default function Experience() {
  const navigate = useNavigate()

  return (
    <section id="experience" className="min-h-screen flex items-center py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Where I've Worked
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Click on each role to explore the projects, teams, and impact in detail.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 -translate-x-1/2" />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start gap-6 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } group cursor-pointer`}
                onClick={() => navigate(`/experience/${exp.id}`)}
              >
                <div className="hidden md:flex flex-1" />
                <div className="absolute left-0 md:left-1/2 w-5 h-5 -translate-x-1/2 bg-primary-500 rounded-full border-4 border-white dark:border-black shadow-sm z-10" />
                <div className="flex-1 pl-8 md:pl-0 w-full">
                  <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 md:p-6 shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-lg hover:border-primary-400 dark:hover:border-primary-700 transition-all duration-300 group/card">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <HiBriefcase className="w-4 h-4 text-primary-500" />
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                          {exp.period}
                        </span>
                      </div>
                      <HiArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 opacity-0 -translate-x-2 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover/card:text-primary-600 dark:group-hover/card:text-primary-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-2">
                      {exp.company}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {exp.tech.slice(0, 4).map((t) => (
                        <span key={t} className="px-2 py-0.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-md">
                          {t}
                        </span>
                      ))}
                      {exp.tech.length > 4 && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md">
                          +{exp.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
