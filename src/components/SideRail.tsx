import { useReducedMotion } from 'framer-motion'
import { useActiveSection } from '../hooks/useActiveSection'
import { navLinks, sectionIds } from '../data/site'

/**
 * Vertical section index pinned to the left gutter, only on screens wide
 * enough to leave room beside the page column. Mirrors the navbar links.
 */
export default function SideRail() {
  const active = useActiveSection(sectionIds)
  const reduceMotion = useReducedMotion()

  return (
    <nav
      aria-label="Sections"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 min-[1440px]:block"
    >
      <ul className="flex flex-col gap-1 border-l-[1.5px] border-hair">
        {navLinks.map((link) => {
          const isActive = active === link.href
          return (
            <li key={link.href}>
              <button
                onClick={() =>
                  document.getElementById(link.href)?.scrollIntoView({
                    behavior: reduceMotion ? 'auto' : 'smooth',
                  })
                }
                aria-current={isActive ? 'true' : undefined}
                className={`-ml-[1.5px] block border-l-[3px] py-1 pl-3 font-mono text-xs transition-colors duration-200 ${
                  isActive
                    ? 'border-accent text-accent-ink'
                    : 'border-transparent text-faint hover:text-ink'
                }`}
              >
                / {link.label.toLowerCase()}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
