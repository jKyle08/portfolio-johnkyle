import type { ServiceItem } from '@/types/portfolio';

export const servicesData: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    summary: 'Tailored business applications aligned with real operational workflows.',
    description:
      'Design and implementation of custom software solutions built around specific organizational processes, reporting needs, and long-term maintainability.',
    deliverables: [
      'Requirements analysis and functional scope breakdown',
      'Modular application architecture and source codebase',
      'Role-based workflows and operational reporting',
      'Deployment documentation and handover support',
    ],
    technologies: ['ASP.NET Core', 'Spring Boot', 'TypeScript', 'React', 'SQL Server'],
    icon: 'code',
  },
  {
    id: 'backend-api',
    title: 'Backend and API Development',
    summary: 'Reliable REST APIs, domain logic, and structured service integrations.',
    description:
      'Engineering clean backend services, validated endpoints, and well-structured business logic designed for data integrity and predictable integration.',
    deliverables: [
      'RESTful API design and schema validation',
      'Authentication, authorization, and access control',
      'Third-party and inter-system API integrations',
      'Structured error handling and API documentation',
    ],
    technologies: ['ASP.NET Core', 'Spring Boot', 'NestJS', 'Node.js', 'REST APIs'],
    icon: 'server',
  },
  {
    id: 'enterprise-apps',
    title: 'Enterprise Application Development',
    summary: 'Operational systems for inventory, accounting, healthcare, and administration.',
    description:
      'Development of multi-module enterprise platforms supporting day-to-day workflows, approvals, audit trails, and structured reporting.',
    deliverables: [
      'Multi-module operational workflows and approval pipelines',
      'Inventory, registry, and administrative modules',
      'Structured report generation and export pipelines',
      'Maintainable layered architecture for ongoing growth',
    ],
    technologies: ['C#', 'ASP.NET MVC', 'Java', 'Spring Boot', 'SQL Server', 'MySQL'],
    icon: 'building',
  },
  {
    id: 'web-apps',
    title: 'Web Application Development',
    summary: 'Responsive, accessible, and fast modern web applications.',
    description:
      'Building clean web interfaces with strong visual hierarchy, responsive layouts across desktop and mobile, and reliable state management.',
    deliverables: [
      'Responsive UI built with reusable component systems',
      'Type-safe frontend integration with backend APIs',
      'Accessible forms, validation, and interactive workflows',
      'Production-optimized deployment on modern hosting',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    icon: 'globe',
  },
  {
    id: 'database-design',
    title: 'Database Design and Integration',
    summary: 'Normalized relational schemas, SQL tuning, and reliable data pipelines.',
    description:
      'Database modeling, SQL query optimization, and structured data integration to keep transactional systems accurate and responsive.',
    deliverables: [
      'Normalized relational schema design and migrations',
      'Indexing review and SQL query optimization',
      'Stored procedures and reporting views',
      'Application data access and synchronization workflows',
    ],
    technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Supabase'],
    icon: 'database',
  },
  {
    id: 'system-maintenance',
    title: 'System Enhancement and Maintenance',
    summary: 'Modernizing components, resolving issues, and improving existing codebases.',
    description:
      'Targeted improvements for existing applications—from bug resolution and performance fixes to incremental refactoring and feature additions.',
    deliverables: [
      'Codebase audit and issue root-cause analysis',
      'Defect fixes and stability improvements',
      'Incremental module modernization and refactoring',
      'Feature enhancements without disrupting existing users',
    ],
    technologies: ['ASP.NET Core', 'ASP.NET MVC', 'Spring Boot', 'React', 'Docker', 'Git'],
    icon: 'wrench',
  },
];
