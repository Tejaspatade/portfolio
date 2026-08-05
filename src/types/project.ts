/** Controls how much room a card claims in the bento grid (md+ only). */
export type ProjectSize = 'small' | 'wide' | 'tall' | 'large'

/**
 * Placeholder treatment shown until a poster or video exists in /public.
 * Kept to a fixed set so the grid stays within one palette instead of
 * turning into a rainbow of unrelated gradients.
 */
export type ProjectTone = 'ink' | 'accent' | 'warm'

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  size: ProjectSize
  tone: ProjectTone
  /** Shown as mono metadata on the card, e.g. '2024' or 'Client work'. */
  year?: string
  context?: string
  /**
   * Optional explicit media paths. When omitted the card falls back to the
   * convention paths in lib/assets.ts (/projects/<id>.mp4 and .jpg), so
   * dropping a file into /public is enough to make it appear.
   */
  video?: string
  poster?: string
  /** Links render only when set to a real URL — '#' and '' are ignored. */
  liveUrl?: string
  repoUrl?: string
  caseStudyUrl?: string
}
