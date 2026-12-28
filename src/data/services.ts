import type { ServiceItem } from '@/types/portfolio';

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    summary: 'Tailored business applications aligned with real operational workflows.',
    description:
      'End-to-end design and implementation of custom web and internal business applications structured around your specific workflows, user roles, reporting requirements, and long-term maintainability.',
    deliverables: [
      'Requirements analysis and phased functional scope breakdown',
      'Modular full-stack codebase with clear separation of domain and data layers',
      'Role-based operational workflows, forms, and structured reporting outputs',
      'Deployment setup, technical documentation, and handover guidance',
    ],
    technologies: ['ASP.NET Core', 'Spring Boot', 'TypeScript', 'React', 'SQL Server', 'PostgreSQL'],
    icon: 'code',
  },
  {
    id: 'backend-api',
    title: 'Backend and API Development',
    summary: 'Reliable REST APIs, domain logic, and structured service integrations.',
    description:
      'Engineering server-side business logic, validated REST APIs, and dependable system-to-system integrations built for transactional consistency, clear contracts, and predictable maintenance.',
    deliverables: [
      'RESTful API architecture, endpoint implementation, and request validation',
      'Authentication, role-based authorization, and structured error handling',
      'Inter-module and third-party API integrations with clean data contracts',
      'API usage documentation and maintainability-focused service structure',
    ],
    technologies: ['ASP.NET Core', 'Spring Boot', 'NestJS', 'Node.js', 'REST APIs'],
    icon: 'server',
  },
  {
    id: 'enterprise-apps',
    title: 'Enterprise Application Development',
    summary: 'Operational systems for inventory, accounting, healthcare, and administration.',
    description:
      'Development of multi-module enterprise platforms grounded in hands-on experience with healthcare information systems and multi-tenant ERP suites—supporting approvals, registries, inventory tracking, and operational reporting.',
    deliverables: [
      'Multi-module operational workflows, approval states, and auditability',
      'Inventory, registry, billing, or administrative management modules',
      'Structured operational report templates and export pipelines',
      'Layered enterprise architecture built for incremental module expansion',
    ],
    technologies: ['C#', 'ASP.NET MVC', 'Java', 'Spring Boot', 'SQL Server', 'MySQL'],
    icon: 'building',
  },
  {
    id: 'web-apps',
    title: 'Web Application Development',
    summary: 'Responsive, accessible, and fast modern web applications.',
    description:
      'Building clean, type-safe web applications and interactive business sites with strong visual hierarchy, responsive desktop and mobile layouts, accessible forms, and reliable backend integration.',
    deliverables: [
      'Responsive user interfaces built with reusable TypeScript and React components',
      'Type-safe frontend integration with REST APIs and hosted backends',
      'Accessible multi-step forms, filtering, validation, and interactive flows',
      'Production-optimized build and deployment configuration',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    icon: 'globe',
  },
  {
    id: 'database-design',
    title: 'Database Design and Integration',
    summary: 'Normalized relational schemas, SQL tuning, and reliable data pipelines.',
    description:
      'Relational database modeling, query tuning, and data-layer integration focused on keeping transactional records accurate, auditable, and responsive under day-to-day operational load.',
    deliverables: [
      'Normalized relational schema design, constraints, and migration scripts',
      'SQL query optimization, indexing review, and bottleneck diagnostics',
      'Stored procedures, views, and reporting queries for operational summaries',
      'Application ORM mappings and structured data synchronization workflows',
    ],
    technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Supabase'],
    icon: 'database',
  },
  {
    id: 'system-maintenance',
    title: 'System Enhancement and Maintenance',
    summary: 'Modernizing components, resolving issues, and improving existing codebases.',
    description:
      'Targeted engineering support for existing production applications—resolving defects, improving query and UI responsiveness, refactoring brittle modules, and shipping new features without disrupting active users.',
    deliverables: [
      'Codebase walkthrough, issue triage, and root-cause analysis',
      'Bug fixes, validation hardening, and stability improvements',
      'Incremental refactoring and modernization of legacy views or endpoints',
      'Scoped feature additions aligned with existing architecture and Git workflows',
    ],
    technologies: ['ASP.NET Core', 'ASP.NET MVC', 'Spring Boot', 'React', 'Docker', 'Git'],
    icon: 'wrench',
  },
];
