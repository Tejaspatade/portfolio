import { useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { HiExternalLink, HiCode, HiPlay } from 'react-icons/hi'
import type { Project } from '../types'

const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with real-time inventory, payment processing, and an admin dashboard.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    size: 'large',
    gradient: 'from-emerald-500 to-teal-600',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: '2',
    title: 'Task Management',
    description: 'Collaborative kanban board with real-time updates and team workspaces.',
    tech: ['Next.js', 'TypeScript', 'MongoDB'],
    size: 'small',
    gradient: 'from-violet-500 to-purple-600',
    liveUrl: '#',
  },
  {
    id: '3',
    title: 'AI Content Gen',
    description: 'AI-powered blog and social media content generator.',
    tech: ['React', 'Python', 'OpenAI'],
    size: 'small',
    gradient: 'from-amber-500 to-orange-600',
    repoUrl: '#',
  },
  {
    id: '4',
    title: 'Weather Dashboard',
    description: 'Real-time weather tracking with interactive maps and forecasts.',
    tech: ['React', 'D3.js', 'OpenWeather'],
    size: 'small',
    gradient: 'from-sky-500 to-blue-600',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: '5',
    title: 'Chat Application',
    description: 'Real-time messaging app with rooms, file sharing, and typing indicators.',
    tech: ['React', 'Socket.io', 'Node.js'],
    size: 'small',
    gradient: 'from-pink-500 to-rose-600',
    liveUrl: '#',
  },
  {
    id: '6',
    title: 'Analytics Dashboard',
    description: 'Business analytics platform with interactive charts, reports, and data exports.',
    tech: ['React', 'TypeScript', 'D3.js', 'PostgreSQL'],
    size: 'wide',
    gradient: 'from-cyan-500 to-blue-600',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: '7',
    title: 'DevOps Toolkit',
    description: 'CLI tool and dashboard for managing deployments, monitoring, and CI/CD pipelines.',
    tech: ['Go', 'Docker', 'Kubernetes', 'React'],
    size: 'tall',
    gradient: 'from-indigo-500 to-violet-600',
    repoUrl: '#',
  },
]

const sizeStyles: Record<string, string> = {
  small: 'md:col-span-1 md:row-span-1',
  medium: 'md:col-span-1 md:row-span-1',
  large: 'md:col-span-2 md:row-span-2',
  wide: 'md:col-span-2 md:row-span-1',
  tall: 'md:col-span-1 md:row-span-2',
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleMouseEnter = useCallback(() => {
    videoRef.current?.play()
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`relative overflow-hidden rounded-2xl group cursor-pointer ${sizeStyles[project.size]}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Gradient placeholder */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-opacity duration-500 group-hover:opacity-0`} />

      {/* Video (hidden until hover) */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-10 group-hover:opacity-0 transition-opacity duration-500">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }} />
      </div>

      {/* Always-visible content */}
      <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between">
        <div className="flex justify-end">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
            <HiPlay className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>
        <div className="translate-y-0 group-hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-white font-bold text-sm md:text-lg drop-shadow-lg">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {project.tech.slice(0, 2).map((t) => (
              <span key={t} className="px-1.5 py-0.5 text-[10px] font-medium bg-white/20 text-white/80 rounded backdrop-blur-sm">
                {t}
              </span>
            ))}
            {project.tech.length > 2 && (
              <span className="px-1.5 py-0.5 text-[10px] font-medium bg-white/20 text-white/80 rounded backdrop-blur-sm">
                +{project.tech.length - 2}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Hover overlay with full details */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 pointer-events-none group-hover:pointer-events-auto">
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-semibold text-sm md:text-lg mb-0.5">
            {project.title}
          </h3>
          <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-3 line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 text-[10px] font-medium bg-white/20 text-white/90 rounded backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="flex items-center gap-1.5 text-xs font-medium text-white hover:text-emerald-300 transition-colors"
              >
                <HiExternalLink size={14} />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                className="flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white transition-colors"
              >
                <HiCode size={14} />
                Source
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center py-12 bg-slate-100/50 dark:bg-slate-800/30"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Things I've Built
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Hover over each project to see a demo in action.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[200px]">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
