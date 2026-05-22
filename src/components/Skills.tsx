import { motion } from 'framer-motion'
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiNextdotjs,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiFigma,
  SiMongodb,
} from 'react-icons/si'
import type { Skill } from '../types'

const skills: Skill[] = [
  { name: 'React', icon: 'react', category: 'Frontend' },
  { name: 'TypeScript', icon: 'typescript', category: 'Language' },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend' },
  { name: 'Node.js', icon: 'node', category: 'Backend' },
  { name: 'Next.js', icon: 'next', category: 'Frontend' },
  { name: 'PostgreSQL', icon: 'postgres', category: 'Database' },
  { name: 'MongoDB', icon: 'mongo', category: 'Database' },
  { name: 'Docker', icon: 'docker', category: 'DevOps' },
  { name: 'Git', icon: 'git', category: 'Tools' },
  { name: 'Figma', icon: 'figma', category: 'Design' },
]

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  next: SiNextdotjs,
  postgres: SiPostgresql,
  mongo: SiMongodb,
  docker: SiDocker,
  git: SiGit,
  figma: SiFigma,
}

const categories = [...new Set(skills.map((s) => s.category))]

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
            Skills & Tools
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            My Tech Stack
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Technologies I work with on a daily basis to build amazing products.
          </p>
        </motion.div>

        <div className="space-y-10">
          {categories.map((category, catIndex) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill, index) => {
                    const Icon = iconMap[skill.icon]
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.3,
                          delay: (catIndex * 0.1 + index * 0.05),
                        }}
                        className="group flex items-center gap-2 px-3 py-2 md:px-5 md:py-3 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:border-primary-400 dark:hover:border-primary-700 transition-all duration-300"
                      >
                        {Icon && (
                          <Icon className="w-5 h-5 text-primary-500 group-hover:scale-110 transition-transform duration-300" />
                        )}
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {skill.name}
                        </span>
                      </motion.div>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
