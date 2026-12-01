export type SectionId = 'home' | 'about' | 'experience' | 'projects' | 'contact'

export interface NavLink {
  label: string
  href: SectionId
}
