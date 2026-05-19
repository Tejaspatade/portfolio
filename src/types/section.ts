export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'contact'

export interface NavLink {
  label: string
  href: SectionId
}
