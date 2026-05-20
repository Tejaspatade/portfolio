import { motion } from 'framer-motion'
import { HiCode, HiLightningBolt, HiHeart } from 'react-icons/hi'

const highlights = [
  {
    icon: HiCode,
    title: 'Clean Code',
    description: 'I write readable, maintainable code that scales beautifully.',
  },
  {
    icon: HiLightningBolt,
    title: 'Fast Performance',
    description: 'Optimized for speed with modern best practices and tools.',
  },
  {
    icon: HiHeart,
    title: 'User-Centric',
    description: 'Every pixel and interaction is crafted with the user in mind.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-12 relative bg-neutral-50 dark:bg-neutral-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Who I Am
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            I'm a developer with a deep passion for building digital products
            that make a difference. With experience across the full stack, I
            bring ideas from concept to production.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md border border-neutral-200 dark:border-neutral-800 hover:border-primary-300 dark:hover:border-primary-800 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
