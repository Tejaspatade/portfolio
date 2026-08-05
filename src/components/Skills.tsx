import { motion, useReducedMotion } from 'framer-motion'
import Section from './Section'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <Section
      id="skills"
      index="03"
      label="Stack"
      title="What I build with"
      intro="Grouped by how the work actually splits, rather than by how impressive the list looks."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white p-7 dark:bg-zinc-950 md:p-8"
          >
            <div className="flex items-baseline gap-3">
              <span className="mono-label text-primary-700 dark:text-primary-400">
                {group.index}
              </span>
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {group.category}
              </h3>
            </div>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {group.note}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {group.skills.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="group/skill flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 transition-colors duration-300 hover:border-primary-500/60 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <Icon
                    className="h-4 w-4 text-zinc-400 transition-colors duration-300 group-hover/skill:text-primary-500 dark:text-zinc-500"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-700 dark:text-zinc-200">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
