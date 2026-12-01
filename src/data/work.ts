import type { Experience } from '../types'

/**
 * Roles only — education lives in ./education.ts so a degree never renders
 * with the same weight as a job.
 *
 * Each entry's `id` is the /experience/:id route param.
 *
 * Every number below was confirmed by Tejas (Dec 2026). Do not round them up
 * or add new figures without asking: they need to survive an interview.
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
      'Cut sync latency for ~20 business-critical resources from a 10-minute cycle to seconds by adding a WebSocket channel to a 30+ year-old legacy C++ application.',
      'Eliminated duplicate backend calls in large React components, made a key .NET endpoint 2–3× faster with Redis caching, and moved static-data reads to a read-only database on a US financial services platform.',
      'Built three major Angular modules of a bank’s corporate lending system: loan policy configuration, dealer application status, and loan enhancement and renewal.',
      'Replaced manual debtor data entry with a bulk import module and fixed 20+ regression bugs on the same platform.',
      'Built applied-AI proofs of concept: a RAG pipeline over enterprise documents, demoed to stakeholders, and an LLM and Pandas layer that turns financial reports into insights.',
      'Built reusable UI components in React, Angular and Stencil.js, including shared components consumed across teams.',
      'Unblocked several developers by getting a payroll platform building under WSL, and was recognised by the engineering lead for ownership.',
      'Ran 10+ client demos and technical walkthroughs, working with senior engineers, QA and stakeholders from grooming to release.',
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
        tab: 'Construction ERP',
        client: 'Construction software vendor',
        period: 'May 2026 — Present',
        name: 'Construction ERP (Desktop & Web)',
        description:
          'Construction accounting and project-management suite for a construction software vendor: a 30+ year-old legacy C++ desktop application with a companion web app. My current project, since May 2026.',
        tech: ['C++', 'WebSockets', 'React', 'TypeScript', 'REST APIs'],
        highlights: [
          'Added a WebSocket channel so ~20 business-critical resources reach the web app within seconds instead of waiting for the 10-minute sync cycle',
          'Built the logic that filters and syncs data between the desktop app and the web API',
          'Work mainly in the large legacy C++ codebase',
          'Build web frontend features in React',
          'Integrating a third-party AI assistant chatbot into the web app (in progress)',
          'Ramped onto an unfamiliar domain and stack quickly, under delivery pressure',
        ],
      },
      {
        tab: 'Fintech platform',
        client: 'US financial services firm',
        name: 'Financial Services Platform',
        description:
          'Web platform for a US financial services firm, with a React frontend and a .NET/C# backend, where I worked across both.',
        tech: ['React', 'TypeScript', '.NET', 'C#', 'Redis', 'Python', 'FastAPI'],
        highlights: [
          'Eliminated duplicate backend calls by fixing useEffect logic and redundant dependencies in large React components',
          'Made a key endpoint 2–3× faster with Redis caching',
          'Served static-data GET requests from a read-only database',
          'Replaced manual debtor data entry with a bulk Import Debtor Data module',
          'Built and extended the Workflow module',
          'Worked extensively on the .NET/C# backend, including a REST API integration layer',
          'Fixed 20+ regression bugs',
          'Built an AI proof of concept in Python and FastAPI on top of the Reports module: an LLM summarises generated reports and Pandas surfaces insights on debtors, their debts and engagements',
          'Presented work directly in client demos',
        ],
      },
      {
        tab: 'Corporate lending',
        client: 'Major Indian private bank',
        name: 'Corporate Loan Decisioning',
        description:
          'Corporate lending system for a major Indian private bank, used daily by bank staff to review, sanction and reject high-value corporate loans.',
        tech: ['Angular', 'TypeScript', 'REST APIs'],
        highlights: [
          'Built three major modules: loan policy configuration, dealer application status, and loan enhancement and renewal',
          'Policy configuration decides which applicants’ loans are sanctioned automatically and routes the rest into a manual deviation flow',
          'Delivered inside an agile cross-functional team',
        ],
      },
      {
        tab: 'Payroll & HR',
        client: 'Global HR & payroll provider',
        name: 'Enterprise Payroll & HR Platform',
        description:
          'Payroll and HR platform for a global HR and payroll provider, delivered under strict compliance and review requirements.',
        tech: ['Angular', 'Stencil.js', 'TypeScript', 'REST APIs'],
        highlights: [
          'Built reusable UI components in Angular and Stencil.js, used across the platform',
          'Integrated the Angular UI with the platform’s Java REST APIs',
          'Worked within the client’s compliance and review process',
          'Unblocked several developers by getting the project to build under WSL when it would not build on native Windows; recognised by the engineering lead for ownership',
        ],
      },
      {
        tab: 'AI proofs of concept',
        client: 'Internal R&D',
        name: 'AI Document Intelligence (POC)',
        description:
          'Proof of concept exploring GenAI integration for enterprise document retrieval: RAG pipelines, embeddings and vectorisation workflows, with Pandas-based analysis of the results.',
        tech: ['Python', 'FastAPI', 'GenAI', 'Pandas'],
        highlights: [
          'Implemented a RAG pipeline for document retrieval',
          'Built embeddings and vectorisation workflows',
          'Analysed output quality with Pandas',
          'Demoed the working prototype to stakeholders',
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
