import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiPlay } from 'react-icons/fi'
import Section from './Section'
import { ASSETS, isRealLink, useAsset } from '../lib/assets'
import { useInView, useIsTouch } from '../hooks/useInView'
import { projects } from '../data/projects'
import type { Project, ProjectSize, ProjectTone } from '../types'

const sizeStyles: Record<ProjectSize, string> = {
  small: 'md:col-span-1 md:row-span-1',
  wide: 'md:col-span-2 md:row-span-1',
  tall: 'md:col-span-1 md:row-span-2',
  large: 'md:col-span-2 md:row-span-2',
}

/** Placeholder treatments, all derived from the one accent + the neutral ramp. */
const toneStyles: Record<ProjectTone, string> = {
  ink: 'from-zinc-700 via-zinc-800 to-zinc-950',
  accent: 'from-primary-500 via-primary-600 to-primary-800',
  warm: 'from-zinc-600 via-zinc-800 to-primary-950',
}

/**
 * Media layer. Upgrades itself as assets appear in /public:
 *   nothing        → designed gradient placeholder
 *   <id>.jpg       → poster image
 *   <id>.mp4       → poster + video that plays on hover (or in view on touch)
 */
function ProjectMedia({
  project,
  position,
  active,
}: {
  project: Project
  position: string
  active: boolean
}) {
  const videoSrc = project.video ?? ASSETS.projectVideo(project.id)
  const posterSrc = project.poster ?? ASSETS.projectPoster(project.id)
  const videoState = useAsset(videoSrc)
  const posterState = useAsset(posterSrc)
  const videoRef = useRef<HTMLVideoElement>(null)

  const hasVideo = videoState === 'present'
  const hasPoster = posterState === 'present'

  useEffect(() => {
    const video = videoRef.current
    if (!video || !hasVideo) return

    if (active) {
      void video.play().catch(() => {
        /* autoplay refused — the poster stays up, which is a fine fallback */
      })
    } else {
      video.pause()
      video.currentTime = 0
    }
  }, [active, hasVideo])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Placeholder — always rendered underneath so nothing ever flashes empty */}
      <div className={`absolute inset-0 bg-gradient-to-br ${toneStyles[project.tone]}`}>
        <div className="absolute inset-0 bg-hatch opacity-60" />
        <span
          className="absolute bottom-4 right-5 font-display text-[5rem] font-semibold leading-none text-white/[0.07] md:text-[7rem]"
          aria-hidden="true"
        >
          {position}
        </span>
      </div>

      {hasPoster && (
        <img
          src={posterSrc}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
        />
      )}

      {hasVideo && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={hasPoster ? posterSrc : undefined}
          aria-label={`${project.title} demo`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Play affordance only appears when there is genuinely something to play */}
      {hasVideo && (
        <span
          className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-opacity duration-300 ${
            active ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          <FiPlay className="ml-0.5 h-3.5 w-3.5" />
        </span>
      )}

      {/* Scrim for the overlaid text on md+ */}
      <div className="absolute inset-0 hidden bg-gradient-to-t from-black/90 via-black/40 to-transparent md:block" />
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const isTouch = useIsTouch()
  const inView = useInView(cardRef, { threshold: 0.6, enabled: isTouch })
  const [hovered, setHovered] = useState(false)

  // Hover drives playback on pointer devices; visibility does on touch, where
  // there is no hover state to rely on.
  const active = isTouch ? inView : hovered

  const links = [
    { href: project.liveUrl, label: 'Live', icon: FiExternalLink },
    { href: project.repoUrl, label: 'Source', icon: FiGithub },
    { href: project.caseStudyUrl, label: 'Case study', icon: FiExternalLink },
  ].filter((link) => isRealLink(link.href))

  const position = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      ref={cardRef}
      tabIndex={0}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow duration-500 ease-smooth hover:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.28)] dark:border-zinc-800 dark:bg-zinc-900 ${sizeStyles[project.size]}`}
    >
      {/* Media: a banner on mobile, the full card face from md up */}
      <div className="relative aspect-[16/10] w-full md:absolute md:inset-0 md:aspect-auto">
        <ProjectMedia project={project} position={position} active={active} />
      </div>

      {/* Content: below the media on mobile, overlaid in the scrim on md+ */}
      <div className="relative flex flex-1 flex-col justify-end p-5 md:absolute md:inset-x-0 md:bottom-0 md:p-6">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] text-zinc-400 md:text-white/50">
            {position}
          </span>
          {project.context && (
            <span className="font-mono text-[10px] uppercase tracking-label text-zinc-400 md:text-white/60">
              {project.context}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-zinc-900 dark:text-white md:text-white md:drop-shadow-sm">
          {project.title}
        </h3>

        {/* Collapsed on md+ until hover/focus; always open on touch layouts.
            grid-rows 0fr→1fr animates height smoothly without a magic max-height. */}
        <div className="md:grid md:grid-rows-[0fr] md:transition-[grid-template-rows] md:duration-500 md:ease-smooth md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr] md:group-focus:grid-rows-[1fr]">
          <div className="md:overflow-hidden">
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:pt-1 md:text-white/75">
              {project.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="tag md:border-white/15 md:bg-white/10 md:text-white/80 md:backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {links.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-mono text-[11px] uppercase tracking-label text-zinc-600 hover:text-primary-700 dark:text-zinc-300 md:text-white/80 md:hover:text-primary-300"
              >
                <Icon className="h-3 w-3" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="02"
      label="Selected work"
      title="Things I've built"
      intro="Platform work from client engagements, plus the internal proof-of-concepts where I get to pick the stack."
      muted
    >
      <div className="grid grid-cols-1 gap-5 md:auto-rows-[210px] md:grid-cols-4 md:gap-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
