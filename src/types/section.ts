export type SectionId =
  | 'home'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'about'
  | 'contact'

export interface NavLink {
  label: string
  href: SectionId
}
