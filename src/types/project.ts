export type ProjectSize = 'small' | 'medium' | 'large' | 'wide' | 'tall'

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  size: ProjectSize
  gradient: string
  video?: string
  poster?: string
  liveUrl?: string
  repoUrl?: string
}
