import { motion } from 'framer-motion'
import { HiBriefcase } from 'react-icons/hi'
import type { Experience as ExperienceType } from '../types'

const experiences: ExperienceType[] = [
  {
    company: 'Tech Corp',
    role: 'Senior Full-Stack Developer',
    period: '2023 — Present',
    description:
      'Led development of microservices architecture serving 1M+ users. Mentored junior developers and established CI/CD pipelines.',
  },
  {
    company: 'StartupXYZ',
    role: 'Full-Stack Developer',
    period: '2021 — 2023',
    description:
      'Built and shipped the core product from MVP to production. Worked across the entire stack with a small agile team.',
  },
  {
    company: 'Web Agency Co.',
    role: 'Frontend Developer',
    period: '2019 — 2021',
    description:
      'Developed responsive web applications for diverse clients using React and modern CSS frameworks.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Where I've Worked
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            My professional journey and the impact I've made along the way.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company + exp.period}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start gap-6 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:flex flex-1" />
                <div className="absolute left-0 md:left-1/2 w-5 h-5 -translate-x-1/2 bg-primary-500 rounded-full border-4 border-white dark:border-slate-900 shadow-sm z-10" />
                <div className="flex-1 pl-8 md:pl-0">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-2 mb-1">
                      <HiBriefcase className="w-4 h-4 text-primary-500" />
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-3">
                      {exp.company}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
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
