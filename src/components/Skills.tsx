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
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="card p-7 md:p-8"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-medium text-accent-ink">
                {group.index}
              </span>
              <h3 className="font-display text-lg font-bold tracking-tight">
                {group.category}
              </h3>
            </div>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {group.note}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {group.skills.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="group/skill flex items-center gap-2 rounded-lg border-[1.5px] border-hair bg-raised px-3 py-2 transition-all duration-200 ease-bounce hover:-translate-y-0.5 hover:-rotate-2 hover:border-line hover:bg-pop"
                >
                  <Icon
                    className="h-4 w-4 text-faint transition-colors duration-200 group-hover/skill:text-pop-on"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-ink group-hover/skill:text-pop-on">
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
