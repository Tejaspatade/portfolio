import type { Experience } from '../types'

/**
 * Roles only — education lives in ./education.ts so a degree never renders
 * with the same weight as a job.
 *
 * Each entry's `id` is the /experience/:id route param.
 *
 * NOTE: the achievement bullets below still describe responsibilities rather
 * than outcomes. Each one wants a concrete anchor — scale, latency, users,
 * time saved, or what shipped — to carry real weight with a reviewer.
 */
export const work: Experience[] = [
  {
    id: 'byteridge',
    company: 'Byteridge',
    role: 'Software Engineer, SDE-1',
    period: 'Aug 2024 — Present',
    location: 'Hyderabad, India',
    website: 'https://byteridge.com',
    description:
      'Building and maintaining production-scale enterprise, fintech and AI-integrated applications across several technology stacks. My work spans frontend, backend, desktop and applied-AI development — Angular, React, Stencil.js, Java, .NET, C++, Python and FastAPI — on engagements for a global HR and payroll provider, a major Indian private bank, a US financial services firm and a construction software vendor.',
    achievements: [
      'Shipped features into production enterprise and fintech applications across four client engagements and multiple technology stacks.',
      'Built scalable, reusable interface components in Angular, React and Stencil.js, including shared components consumed across teams.',
      'Developed and integrated backend functionality across Java, .NET and Python FastAPI services, covering REST integrations and enterprise workflow logic.',
      'Built applied-AI proof-of-concepts: GenAI integrations, RAG pipelines, embeddings and vectorisation workflows, and data analysis with Pandas.',
      'Worked directly with senior engineers, QA and stakeholders through agile delivery cycles, from grooming to release.',
      'Ran client demos, technical walkthroughs and debugging sessions as the engineer closest to the feature.',
    ],
    tech: [
      'Angular',
      'React',
      'Stencil.js',
      'TypeScript',
      'Java',
      '.NET',
      'C++',
      'Python',
      'FastAPI',
    ],
    projects: [
      {
        name: 'Enterprise Payroll & HR Platform',
        description:
          'Production payroll and HR platform for a global HR and payroll provider, handling large-scale workforce operations under complex business logic and compliance requirements.',
        tech: ['Angular', '.NET', 'C#', 'REST APIs'],
        highlights: [
          'Built reusable Angular UI components used across the platform',
          'Developed backend services integrating with enterprise workflows',
          'Worked within existing compliance and review constraints',
        ],
      },
      {
        name: 'Fintech Banking Application',
        description:
          'Banking application for a major Indian private bank covering secure account operations, financial management and enterprise transaction processing.',
        tech: ['React', 'Java', 'TypeScript', 'REST APIs'],
        highlights: [
          'Built performance-sensitive React interfaces',
          'Integrated Java REST services on the backend',
          'Delivered inside an agile cross-functional team',
        ],
      },
      {
        name: 'Financial Services Platform',
        description:
          'Financial services platform for a US financial services firm with streamlined internal workflows, data processing pipelines and responsive interfaces.',
        tech: ['Angular', 'Python', 'FastAPI'],
        highlights: [
          'Developed frontend features in Angular',
          'Contributed to FastAPI backend services',
          'Presented work directly in client demos',
        ],
      },
      {
        name: 'Construction Enterprise Software',
        description:
          'Construction accounting and project management platform for a construction software vendor, serving industry-specific workflows.',
        tech: ['React', 'Stencil.js', '.NET', 'TypeScript'],
        highlights: [
          'Built framework-agnostic components with Stencil.js',
          'Integrated .NET backend services',
          'Ramped onto an unfamiliar domain and stack under delivery pressure',
        ],
      },
      {
        name: 'AI Document Intelligence (POC)',
        description:
          'Proof of concept exploring GenAI integration for enterprise document retrieval: RAG pipelines, embeddings and vectorisation workflows, with Pandas-based analysis of the results.',
        tech: ['Python', 'FastAPI', 'GenAI', 'Pandas'],
        highlights: [
          'Implemented a RAG pipeline for document retrieval',
          'Built embeddings and vectorisation workflows',
          'Analysed output quality with Pandas',
        ],
      },
    ],
    teams: [
      { name: 'Cross-Functional Product Team', size: 10, role: 'Software Engineer' },
      { name: 'AI / GenAI POC Squad', size: 4, role: 'Contributor' },
    ],
    clients: [
      { name: 'Global HR & Payroll Provider', industry: 'HR / Payroll · Enterprise' },
      { name: 'Major Indian Private Bank', industry: 'Banking · Fintech' },
      { name: 'US Financial Services Firm', industry: 'Financial Services · Lending' },
      { name: 'Construction Software Vendor', industry: 'Construction ERP · Desktop & Web' },
    ],
  },
]
