import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import type { NavLink } from '../types'

export interface Social {
  label: string
  href: string
  icon: IconType
}

export interface Stat {
  value: string
  label: string
}

/** Single source of truth for identity, navigation and contact details. */
export const site = {
  name: 'Tejas Patade',
  initials: 'TP',
  role: 'Software Engineer',
  company: 'Byteridge',
  location: 'Hyderabad, India',
  email: 'tjspatade@gmail.com',

  /** Hero headline. Kept to one concrete sentence — no adjective stacking. */
  intro:
    'I build production-scale enterprise and fintech systems — and the applied-AI services that sit alongside them.',

  /**
   * Hero stat strip. Every value here is backed by the experience data below;
   * update these together so the two never drift apart.
   */
  stats: [
    { value: 'Since 2024', label: 'Shipping in production' },
    { value: '04', label: 'Enterprise clients' },
    { value: '03', label: 'Domains: fintech · HR · construction' },
  ] satisfies Stat[],

  /** About section: the short tech list and the personal line, in Tejas's words. */
  techHighlights: [
    'React',
    'Angular',
    'TypeScript',
    '.NET / C#',
    'C++',
    'Python / FastAPI',
    'Java',
    'Redis',
  ],
  personalLine:
    'I grew up with a playlist on repeat and a controller in my hands, and not much has changed. If I’m not debugging, I’m probably one more game in or one more song deep.',

  socials: [
    { label: 'GitHub', href: 'https://github.com/Tejaspatade', icon: FiGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tejpatade', icon: FiLinkedin },
    { label: 'X', href: 'https://x.com/tejaspatade1', icon: FaXTwitter },
  ] satisfies Social[],
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
]

/** Section ids in document order — drives navbar scroll-spy. */
export const sectionIds = navLinks.map((link) => link.href)
