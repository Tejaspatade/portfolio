import { HiArrowDown } from 'react-icons/hi'
import type { SectionId } from '../types'

const scrollTo = (id: SectionId) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-white dark:bg-black"
    >
      <div className="relative z-10 px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto w-full">
        <p className="text-base sm:text-lg font-medium text-neutral-500 dark:text-neutral-400 mb-1 animate-fade-in">
          hi.
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-slate-900 dark:text-white mb-4 animate-slide-up leading-none">
          i'm{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-400">
            Tejas
          </span>
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 mb-10 max-w-xl animate-fade-in">
          A little paragraph about who I am — the content will be added later.
        </p>
        <div className="flex flex-col sm:flex-row items-start gap-4 animate-slide-up">
          <button
            onClick={() => scrollTo('projects')}
            className="px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="px-8 py-3.5 border-2 border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-semibold rounded-xl hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-neutral-400 dark:text-neutral-600 hover:text-primary-500 dark:hover:text-primary-400 animate-bounce transition-colors"
        aria-label="Scroll down"
      >
        <HiArrowDown size={24} />
      </button>
    </section>
  )
}
