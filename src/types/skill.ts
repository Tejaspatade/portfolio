import type { IconType } from 'react-icons'

export interface Skill {
  name: string
  icon: IconType
}

export interface SkillGroup {
  /** Two-digit index rendered as mono metadata, e.g. '01'. */
  index: string
  category: string
  /** One line on how this group is actually used — keeps the list honest. */
  note: string
  skills: Skill[]
}
