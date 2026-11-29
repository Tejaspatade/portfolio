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
      'Payroll and HR platform handling large-scale workforce operations under complex business logic and compliance requirements.',
    tech: ['Angular', '.NET', 'C#', 'REST APIs'],
    context: 'Client work · Global HR & payroll provider',
    size: 'large',
    tone: 'accent',
  },
  {
    id: 'banking-app',
    title: 'Fintech Banking Application',
    description:
      'Secure banking operations, financial management and enterprise-grade transaction processing.',
    tech: ['React', 'Java', 'TypeScript', 'REST APIs'],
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
    title: 'Construction Enterprise Software',
    description:
      'Construction accounting and project management platform serving industry-specific workflows.',
    tech: ['React', 'Stencil.js', '.NET', 'TypeScript'],
    context: 'Client work · Construction software vendor',
    size: 'small',
    tone: 'warm',
  },
  {
    id: 'financial-services-platform',
    title: 'Financial Services Platform',
    description:
      'Streamlined internal workflows, data processing pipelines and responsive interfaces for a financial services business.',
    tech: ['Angular', 'Python', 'FastAPI'],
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
      'REST integration layer connecting enterprise workflows across Java, .NET and Python services.',
    tech: ['Java', '.NET', 'Python', 'REST APIs'],
    context: 'Client work',
    size: 'small',
    tone: 'ink',
  },
]
