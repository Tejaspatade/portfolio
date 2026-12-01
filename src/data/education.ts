import type { Education } from '../types'

/**
 * Rendered as compact cards under the work timeline. Coursework is summarised
 * in one line rather than listed as "achievements" — a course list reads as
 * inexperience next to shipped production work.
 */
export const education: Education[] = [
  {
    id: 'be-ai-ds',
    school: 'D. Y. Patil College of Engineering',
    degree: 'B.E., Artificial Intelligence & Data Science',
    period: '2021 — 2024',
    summary:
      'Three years across AI, machine learning, neural networks, NLP, data science, pattern recognition and statistics — the theoretical grounding behind the applied-AI work I do now.',
    focus: ['Machine Learning', 'Neural Networks', 'NLP', 'Data Science', 'Statistics'],
  },
  {
    id: 'diploma-it',
    school: 'Government Polytechnic Mumbai',
    degree: 'Diploma, Information Technology',
    period: '2017 — 2020',
    summary:
      'Core computer science foundations: object-oriented programming, database systems, computer networks and algorithms, taught across C, C++, C#, Java, .NET, Python and SQL.',
    focus: ['OOP', 'DBMS', 'Computer Networks', 'Algorithms'],
  },
]
