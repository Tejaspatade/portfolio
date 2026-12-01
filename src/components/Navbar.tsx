import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { HiMenuAlt4, HiX } from 'react-icons/hi'
import { FiSun, FiMoon, FiArrowUpRight, FiDownload, FiMail } from 'react-icons/fi'
import { useTheme } from '../context/theme'
import { useActiveSection } from '../hooks/useActiveSection'
import { ASSETS, useAsset } from '../lib/assets'
import { navLinks, sectionIds, site } from '../data/site'
import type { NavLink, SectionId } from '../types'
import { RETRO_TAP_EVENT } from '../lib/retro'

/** Nav labels render as shell paths: Work → "~/work". */
const toPath = (link: NavLink) =>
  `~/${link.label.toLowerCase()}`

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-xl focus:border-sticker focus:bg-pop focus:px-5 focus:py-2.5 focus:font-mono focus:text-sm focus:text-pop-on"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'border-b-sticker bg-bg/85 backdrop-blur-xl'
            : 'border-b-sticker border-transparent'
        }`}
      >
        <nav className="container-page flex h-[4.5rem] items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => {
              scrollTo('home')
              window.dispatchEvent(new Event(RETRO_TAP_EVENT))
            }}
            className="group flex items-center gap-3"
            aria-label={`${site.name} — back to top`}
          >
            <span className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl border-sticker bg-pop font-mono text-xs font-medium text-pop-on shadow-sticker-sm transition-transform duration-300 ease-bounce group-hover:rotate-3 group-hover:scale-110">
              {site.initials}
            </span>
            <span className="hidden font-display text-base font-bold tracking-tight sm:block">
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
                  aria-label={link.label}
                  className={`relative px-3 py-1.5 font-mono text-[13px] transition-colors duration-300 ${
                    isActive ? 'text-pop-on' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg border-sticker bg-pop shadow-sticker-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{toPath(link)}</span>
                </button>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {/* Socials live up here (as on most engineer portfolios), wide screens only */}
            <div className="hidden items-center gap-1 lg:flex">
              <a
                href={`mailto:${site.email}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-pop hover:text-pop-on"
                aria-label="Email"
              >
                <FiMail size={16} />
              </a>
              {site.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-pop hover:text-pop-on"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {hasResume && (
              <a
                href={ASSETS.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Résumé (PDF)"
                className="btn-outline hidden px-3.5 py-2 text-xs shadow-sticker-sm md:inline-flex"
              >
                resume.pdf
                <FiDownload className="h-3 w-3" />
              </a>
            )}

            <button
              onClick={toggle}
              className="icon-btn"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {dark ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="icon-btn md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <HiMenuAlt4 size={18} />
            </button>
          </div>
        </nav>

        {/* Reading progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-[3px] origin-left bg-accent"
          aria-hidden="true"
        />
      </header>

      {/* Mobile sheet — full screen, oversized paths */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] bg-bg md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <div className="container-page flex h-[4.5rem] items-center justify-end">
              <button
                onClick={() => setOpen(false)}
                className="icon-btn"
                aria-label="Close menu"
                autoFocus
              >
                <HiX size={18} />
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
                  aria-label={link.label}
                  className="group flex items-baseline gap-4 border-b border-hair py-5 text-left"
                >
                  <span className="mono-label w-6">{`0${i + 1}`}</span>
                  <span className="font-mono text-3xl font-medium transition-colors group-hover:text-accent-ink">
                    {toPath(link)}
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
                  aria-label="Résumé (PDF)"
                  className="btn-primary"
                >
                  resume.pdf
                  <FiDownload className="h-4 w-4" />
                </a>
              )}
              {site.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn h-11 w-11"
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="link-underline font-mono text-xs text-muted"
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
