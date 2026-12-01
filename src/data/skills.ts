import { HiSparkles, HiDatabase } from 'react-icons/hi'
import {
  SiAngular,
  SiReact,
  SiStencil,
  SiTypescript,
  SiPython,
  SiOpenjdk,
  SiCplusplus,
  SiSharp,
  SiDotnet,
  SiFastapi,
  SiPandas,
  SiDocker,
  SiGit,
  SiRedis,
} from 'react-icons/si'
import type { SkillGroup } from '../types'

/**
 * Grouped by how the work actually splits, with a one-line note per group
 * instead of proficiency bars — invented percentages read as filler, and the
 * note carries more information anyway.
 */
export const skillGroups: SkillGroup[] = [
  {
    index: '01',
    category: 'Frontend',
    note: 'Where most of my delivery time goes — component systems that other teams consume.',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Angular', icon: SiAngular },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Stencil.js', icon: SiStencil },
    ],
  },
  {
    index: '02',
    category: 'Backend & Languages',
    note: 'Service work and REST integrations in .NET, Python and Java, plus C++ desktop development.',
    skills: [
      { name: '.NET', icon: SiDotnet },
      { name: 'C#', icon: SiSharp },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Java', icon: SiOpenjdk },
      { name: 'Redis', icon: SiRedis },
    ],
  },
  {
    index: '03',
    category: 'Applied AI',
    note: 'Proof-of-concept work: retrieval pipelines and the data analysis around them.',
    skills: [
      { name: 'GenAI', icon: HiSparkles },
      { name: 'RAG Pipelines', icon: HiDatabase },
      { name: 'Embeddings', icon: HiSparkles },
      { name: 'Pandas', icon: SiPandas },
    ],
  },
  {
    index: '04',
    category: 'Tooling',
    note: 'Day-to-day environment.',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'Docker', icon: SiDocker },
    ],
  },
]
