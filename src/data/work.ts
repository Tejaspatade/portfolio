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
      'Building and maintaining production-scale enterprise, fintech and AI-integrated applications across several technology stacks. My work spans frontend, backend, desktop and applied-AI development — React, Angular, Stencil.js, .NET, C++, Python, FastAPI and Java — on engagements for a global HR and payroll provider, a major Indian private bank, a US financial services firm and a construction software vendor.',
    achievements: [
      'Shipped features into production enterprise and fintech applications across four client engagements and multiple technology stacks.',
      'Built scalable, reusable interface components in React, Angular and Stencil.js, including shared components consumed across teams.',
      'Developed and integrated backend functionality across .NET, Python FastAPI and Java services, covering REST integrations and enterprise workflow logic.',
      'Built applied-AI proof-of-concepts: GenAI integrations, RAG pipelines, embeddings and vectorisation workflows, and data analysis with Pandas.',
      'Worked directly with senior engineers, QA and stakeholders through agile delivery cycles, from grooming to release.',
      'Ran client demos, technical walkthroughs and debugging sessions as the engineer closest to the feature.',
    ],
    tech: [
      'React',
      'Angular',
      'Stencil.js',
      'TypeScript',
      '.NET',
      'C++',
      'Python',
      'FastAPI',
      'Java',
    ],
    projects: [
      {
        name: 'Enterprise Payroll & HR Platform',
        description:
          'Payroll and HR platform for a global HR and payroll provider, delivered under strict compliance and review requirements.',
        tech: ['Angular', 'Stencil.js', 'TypeScript', 'REST APIs'],
        highlights: [
          'Built reusable UI components in Angular and Stencil.js, used across the platform',
          'Integrated the Angular UI with the platform’s Java REST APIs',
          'Worked within the client’s compliance and review process',
          'Recognised by the engineering lead for ownership after getting the project to build under WSL when it would not build on native Windows',
        ],
      },
      {
        name: 'Corporate Loan Decisioning',
        description:
          'Corporate lending workflow for a major Indian private bank: the interface where corporate loan applications are reviewed, accepted or rejected.',
        tech: ['Angular', 'TypeScript', 'Java', 'REST APIs'],
        highlights: [
          'Built the corporate loan accept and reject UI in Angular',
          'Worked on the Java backend services behind the UI',
          'Delivered inside an agile cross-functional team',
        ],
      },
      {
        name: 'Financial Services Platform',
        description:
          'Web platform for a US financial services firm, with a React frontend and a .NET/C# backend, where I worked across both.',
        tech: ['React', 'TypeScript', '.NET', 'C#', 'Redis', 'Python', 'FastAPI'],
        highlights: [
          'Built and extended the Workflow and Import Debtor Data modules',
          'Worked extensively on the .NET/C# backend, including Redis caching and a REST API integration layer',
          'Optimised app performance for large API calls',
          'Fixed a large volume of regression bugs',
          'Built an internal data-science POC in Python and FastAPI and integrated it with the existing app',
          'Presented work directly in client demos',
        ],
      },
      {
        name: 'Construction ERP (Desktop & Web)',
        description:
          'Construction accounting and project-management suite for a construction software vendor: a C++ desktop application with a companion web app. My current project, since May 2026.',
        tech: ['C++', 'React', 'TypeScript', 'REST APIs'],
        highlights: [
          'Work mainly on the C++ desktop application',
          'Built the logic that filters and syncs data between the desktop app and the web API',
          'Build web frontend features in React',
          'Integrating a third-party AI assistant chatbot into the web app',
          'Ramped onto an unfamiliar domain and stack quickly, under delivery pressure',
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
