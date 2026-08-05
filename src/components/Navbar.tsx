import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { HiMenuAlt4, HiX } from 'react-icons/hi'
import { FiSun, FiMoon, FiArrowUpRight, FiDownload } from 'react-icons/fi'
import { useTheme } from '../context/theme'
import { useActiveSection } from '../hooks/useActiveSection'
import { ASSETS, useAsset } from '../lib/assets'
import { navLinks, sectionIds, site } from '../data/site'
import type { SectionId } from '../types'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dark, toggle } = useTheme()
  const active = useActiveSection(sectionIds)
  const reduceMotion = useReducedMotion()
  const hasResume = useAsset(ASSETS.resume) === 'present'

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    restDelta: 0.001,
  })

  // The bar picks up a border and blur only once the hero has scrolled past,
  // so it sits flush against the hero at rest.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the mobile sheet; the body is locked while it is open.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const scrollTo = (id: SectionId) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:bg-zinc-900 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-white dark:focus:text-zinc-900"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80'
            : 'border-b border-transparent'
        }`}
      >
        <nav className="container-page flex h-[4.5rem] items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => scrollTo('home')}
            className="group flex items-center gap-3"
            aria-label={`${site.name} — back to top`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 font-mono text-xs font-medium transition-colors duration-300 group-hover:border-primary-500 group-hover:text-primary-700 dark:border-zinc-700 dark:group-hover:text-primary-400">
              {site.initials}
            </span>
            <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">
              {site.name}
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-label transition-colors duration-300 ${
                    isActive
                      ? 'text-zinc-900 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-primary-500"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {hasResume && (
              <a
                href={ASSETS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 font-mono text-[11px] uppercase tracking-label transition-colors duration-300 hover:border-primary-500 hover:text-primary-700 dark:border-zinc-700 dark:hover:text-primary-400 md:inline-flex"
              >
                Résumé
                <FiDownload className="h-3 w-3" />
              </a>
            )}

            <button
              onClick={toggle}
              className="rounded-full p-2.5 text-zinc-500 transition-colors duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="rounded-full p-2.5 text-zinc-500 transition-colors duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <HiMenuAlt4 size={20} />
            </button>
          </div>
        </nav>

        {/* Reading progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-px origin-left bg-primary-500"
          aria-hidden="true"
        />
      </header>

      {/* Mobile sheet — full screen, oversized type */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] bg-white dark:bg-zinc-950 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <div className="container-page flex h-[4.5rem] items-center justify-end">
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-2.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                aria-label="Close menu"
                autoFocus
              >
                <HiX size={22} />
              </button>
            </div>

            <nav className="container-page mt-6 flex flex-col">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.04 * i }}
                  onClick={() => scrollTo(link.href)}
                  className="group flex items-baseline gap-4 border-b border-zinc-200 py-5 text-left dark:border-zinc-800"
                >
                  <span className="mono-label w-6">{`0${i + 1}`}</span>
                  <span className="font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-primary-700 dark:group-hover:text-primary-400">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="container-page mt-10 flex flex-wrap items-center gap-3">
              {hasResume && (
                <a
                  href={ASSETS.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Résumé
                  <FiDownload className="h-4 w-4" />
                </a>
              )}
              {site.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-primary-500 hover:text-primary-700 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-primary-400"
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="link-underline font-mono text-xs text-zinc-500 dark:text-zinc-400"
              >
                {site.email}
                <FiArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
