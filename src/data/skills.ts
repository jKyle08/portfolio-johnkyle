import type { SkillGroup } from '@/types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description: 'Server-side languages, application frameworks, domain logic, and API engineering.',
    items: [
      { name: 'C#', context: 'Enterprise .NET application development' },
      { name: 'ASP.NET Core', context: 'Modular web services & REST APIs' },
      { name: 'ASP.NET MVC', context: 'Public-sector & enterprise web systems' },
      { name: 'Java', context: 'Multi-tenant ERP backend engineering' },
      { name: 'Spring Boot', context: 'Enterprise services & Hibernate/JPA workflows' },
      { name: 'NestJS', context: 'Structured TypeScript backend services' },
      { name: 'Node.js', context: 'JavaScript runtime, APIs & serverless tooling' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Accessible, responsive web interfaces and component-driven client applications.',
    items: [
      { name: 'React', context: 'Component-driven web applications' },
      { name: 'Next.js', context: 'Modern React application architecture' },
      { name: 'TypeScript', context: 'Type-safe frontend & backend development' },
      { name: 'JavaScript', context: 'ES6+ browser & application engineering' },
      { name: 'HTML', context: 'Semantic, accessible document structure' },
      { name: 'CSS', context: 'Design tokens & responsive layouts' },
      { name: 'Tailwind CSS', context: 'Utility-first design-system styling' },
    ],
  },
  {
    id: 'database',
    title: 'Database Engineering',
    description: 'Relational data modeling, query optimization, transactional integrity, and reporting.',
    items: [
      { name: 'SQL Server', context: 'T-SQL, stored procedures & healthcare schemas' },
      { name: 'PostgreSQL', context: 'Relational application data modeling' },
      { name: 'MySQL', context: 'Multi-tenant ERP transactional persistence' },
      { name: 'Supabase', context: 'Hosted PostgreSQL, auth & API workflows' },
    ],
  },
  {
    id: 'integration-infrastructure',
    title: 'Integration & Infrastructure',
    description: 'Service contracts, containerization, version control, and web deployment workflows.',
    items: [
      { name: 'REST APIs', context: 'Service contracts & cross-system integration' },
      { name: 'Docker', context: 'Containerized local & deployment environments' },
      { name: 'Git', context: 'Branching & collaborative version control' },
      { name: 'GitHub', context: 'Code reviews & repository workflows' },
      { name: 'Netlify', context: 'Static hosting & serverless functions' },
    ],
  },
];
