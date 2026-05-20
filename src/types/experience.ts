export interface ExperienceProject {
  name: string
  description: string
  tech: string[]
  highlights: string[]
}

export interface ExperienceTeam {
  name: string
  size: number
  role: string
}

export interface ExperienceClient {
  name: string
  industry: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string
  location?: string
  logo?: string
  website?: string
  projects: ExperienceProject[]
  teams: ExperienceTeam[]
  clients: ExperienceClient[]
  achievements: string[]
  tech: string[]
}
