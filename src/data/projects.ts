import type { Project } from '../types'

/**
 * Bento sizes are tuned so the seven cards tile a 4-column grid with no gaps:
 *
 *   ┌───────────┬────┬────┐
 *   │           │    │ 03 │
 *   │    01     │ 02 ├────┤
 *   │           │    │ 04 │
 *   ├───────────┼────┼────┤
 *   │    05     │ 06 │ 07 │
 *   └───────────┴────┴────┘
 *
 * Re-check the packing if you add or reorder entries. Sizes apply from md up;
 * below that every card stacks into a single readable column.
 *
 * Media: drop public/projects/<id>.mp4 and/or public/projects/<id>.jpg and the
 * card upgrades itself from placeholder → poster → hover-to-play video.
 * Links only render when they point somewhere real, so leaving liveUrl and
 * repoUrl unset is safe.
 */
export const projects: Project[] = [
  {
    id: 'construction-erp',
    title: 'Construction ERP, Desktop & Web',
    description:
      'A WebSocket channel that syncs ~20 business-critical resources from a 30+ year-old C++ desktop app to the web in seconds instead of every 10 minutes.',
    tech: ['C++', 'WebSockets', 'React', 'TypeScript'],
    context: 'Client work · Construction software vendor',
    size: 'large',
    tone: 'accent',
  },
  {
    id: 'banking-app',
    title: 'Corporate Loan Decisioning',
    description:
      'Loan policy configuration, dealer application status, and enhancement and renewal modules for a bank’s corporate lending system, used daily by its staff.',
    tech: ['Angular', 'TypeScript', 'REST APIs'],
    context: 'Client work · Major Indian private bank',
    size: 'tall',
    tone: 'ink',
  },
  {
    id: 'ai-document-intelligence',
    title: 'AI Document Intelligence',
    description:
      'RAG pipeline over enterprise documents — embeddings, vectorisation and a FastAPI retrieval service, with Pandas analysis of the results.',
    tech: ['Python', 'FastAPI', 'GenAI', 'Pandas'],
    context: 'Internal POC',
    size: 'small',
    tone: 'ink',
  },
  {
    id: 'hr-payroll-platform',
    title: 'Enterprise Payroll & HR Platform',
    description:
      'Payroll and HR platform for a global payroll provider, built under strict compliance and review requirements.',
    tech: ['Angular', 'Stencil.js', 'TypeScript', 'REST APIs'],
    context: 'Client work · Global HR & payroll provider',
    size: 'small',
    tone: 'warm',
  },
  {
    id: 'financial-services-platform',
    title: 'Financial Services Platform',
    description:
      'Removed duplicate backend calls from large React components, Redis caching that made a key endpoint 2–3× faster, a bulk debtor import and 20+ regression fixes.',
    tech: ['React', '.NET', 'C#', 'Redis'],
    context: 'Client work · US financial services firm',
    size: 'wide',
    tone: 'ink',
  },
  {
    id: 'data-insights',
    title: 'AI Report Insights',
    description:
      'LLM summaries and Pandas analysis on top of a financial platform’s reports, surfacing insights on debtors, their debts and engagements.',
    tech: ['Python', 'FastAPI', 'LLM', 'Pandas'],
    context: 'AI POC · US financial services firm',
    size: 'small',
    tone: 'warm',
  },
  {
    id: 'api-integration-layer',
    title: 'API Integration Layer',
    description:
      'REST API integration layer in the .NET/C# backend of a financial services platform.',
    tech: ['.NET', 'C#', 'REST APIs'],
    context: 'Client work · US financial services firm',
    size: 'small',
    tone: 'ink',
  },
]
