import { FiArrowUp } from 'react-icons/fi'
import { site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold tracking-tight">{site.name}</p>
          <p className="mono-label mt-1.5">
            © {year} · Built with React, TypeScript &amp; Tailwind
          </p>
        </div>

        <div className="flex items-center gap-1">
          {site.socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition-colors duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label={label}
            >
              <Icon size={16} />
            </a>
          ))}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ml-2 flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 font-mono text-[11px] uppercase tracking-label text-zinc-500 transition-colors duration-300 hover:border-primary-500 hover:text-primary-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-primary-400"
          >
            Top
            <FiArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
