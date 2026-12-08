import type { SkillGroup } from '@/types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side application frameworks, business logic, and API engineering.',
    items: [
      { name: 'ASP.NET Core', context: 'Enterprise web services & APIs' },
      { name: 'ASP.NET MVC', context: 'Modular government & web systems' },
      { name: 'Spring Boot', context: 'Enterprise ERP & Java backend' },
      { name: 'NestJS', context: 'Structured TypeScript backend services' },
      { name: 'Node.js', context: 'Serverless functions & tooling' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive web interfaces and interactive developer tools.',
    items: [
      { name: 'React', context: 'Component-driven applications' },
      { name: 'Next.js', context: 'Modern React web applications' },
      { name: 'JavaScript', context: 'ES6+ application engineering' },
      { name: 'TypeScript', context: 'Type-safe frontend & backend code' },
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Design tokens & responsive layout' },
      { name: 'Tailwind CSS', context: 'Design-system styling' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling, SQL optimization, and application data workflows.',
    items: [
      { name: 'SQL Server', context: 'T-SQL, schemas & reporting' },
      { name: 'PostgreSQL', context: 'Relational application data' },
      { name: 'MySQL', context: 'Multi-tenant ERP persistence' },
      { name: 'Supabase', context: 'Hosted Postgres & API workflows' },
    ],
  },
  {
    id: 'tools-infrastructure',
    title: 'Tools and Infrastructure',
    description: 'Version control, containerization, API integration, and deployment pipelines.',
    items: [
      { name: 'Docker', context: 'Containerized local & deployment environments' },
      { name: 'Git', context: 'Branching & collaborative workflows' },
      { name: 'REST APIs', context: 'Service contracts & system integration' },
      { name: 'GitHub', context: 'Code review & repository management' },
      { name: 'Netlify', context: 'Static hosting & serverless functions' },
    ],
  },
];
