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
    id: 'hr-payroll-platform',
    title: 'Enterprise Payroll & HR Platform',
    description:
      'Payroll and HR platform for a global payroll provider, built under strict compliance and review requirements.',
    tech: ['Angular', 'Stencil.js', 'TypeScript', 'REST APIs'],
    context: 'Client work · Global HR & payroll provider',
    size: 'large',
    tone: 'accent',
  },
  {
    id: 'banking-app',
    title: 'Corporate Loan Decisioning',
    description:
      'The interface where a bank’s corporate loan applications are reviewed, accepted or rejected.',
    tech: ['Angular', 'TypeScript', 'Java', 'REST APIs'],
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
    id: 'construction-erp',
    title: 'Construction ERP, Desktop & Web',
    description:
      'Data filtering and sync logic between a C++ desktop app and its web API, plus React UI and an AI assistant chatbot integration.',
    tech: ['C++', 'React', 'TypeScript'],
    context: 'Client work · Construction software vendor',
    size: 'small',
    tone: 'warm',
  },
  {
    id: 'financial-services-platform',
    title: 'Financial Services Platform',
    description:
      'Workflow and debtor-data import modules, Redis caching and performance work on a React and .NET platform.',
    tech: ['React', '.NET', 'C#', 'Redis'],
    context: 'Client work · US financial services firm',
    size: 'wide',
    tone: 'ink',
  },
  {
    id: 'data-insights',
    title: 'Enterprise Data Insights Pipeline',
    description:
      'Processing pipeline deriving actionable insights from enterprise datasets via Pandas and FastAPI services.',
    tech: ['Python', 'Pandas', 'FastAPI'],
    context: 'Internal POC',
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
