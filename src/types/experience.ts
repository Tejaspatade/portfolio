export interface ExperienceProject {
  /** Short label for the engagement tab on the home page. */
  tab: string
  /** Anonymised client, e.g. "Major Indian private bank". Never a real name. */
  client: string
  period?: string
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

/** A role. Drives both the timeline card and its /experience/:id detail page. */
export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string
  location?: string
  /** Optional: drop a file at public/logos/<id>.svg and it renders automatically. */
  logo?: string
  website?: string
  projects?: ExperienceProject[]
  teams?: ExperienceTeam[]
  clients?: ExperienceClient[]
  achievements: string[]
  tech: string[]
}

/**
 * Education is deliberately a separate type from Experience: it renders as a
 * compact card rather than a full timeline entry with a detail page, so a
 * degree never carries the same visual weight as a role.
 */
export interface Education {
  id: string
  school: string
  degree: string
  period: string
  location?: string
  summary: string
  focus: string[]
}
