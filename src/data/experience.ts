import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'south-cotabato-jo',
    organization: 'Provincial Capitol of South Cotabato',
    position: 'Computer Programmer',
    employmentType: 'Job Order Employment',
    period: 'October 2024 – Present',
    isCurrent: true,
    location: 'South Cotabato, Philippines',
    description:
      'Contributing full-stack and backend engineering to the South Cotabato One Health Information System (SCOHIS), supporting citizen registration, clinical triage, supply inventory workflows, inter-facility referral modules, and API-ready interoperability.',
    responsibilities: [
      'Implement and maintain modular application components using C#, ASP.NET Core / .NET Framework, and ASP.NET MVC.',
      'Contribute to core healthcare and supply workflows including Central Supply, Request Slip, Stock Adjustment, Inventory Transfer, Inventory Reports, ER Triage, Patient Registration, Patient Registry, Referral routing, and facility/department transfers.',
      'Participate in UP Manila Standards and Interoperability Lab (SILab) orientations to align local health data workflows with national Universal Health Care (UHC) frameworks.',
      'Design and optimize SQL Server schemas, stored procedures, REST API integrations, and Crystal Reports outputs for facility-level operations.',
    ],
    technologies: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'SQL Server', 'REST APIs', 'JavaScript', 'Crystal Reports'],
    relatedProjects: [
      {
        label: 'South Cotabato One Health Information System',
        slug: 'south-cotabato-one-health-information-system',
      },
    ],
  },
  {
    id: 'eulap',
    organization: 'Eulap',
    position: 'Computer Programmer II',
    employmentType: 'Full-Time Employment',
    period: 'September 2021 – September 2024',
    isCurrent: false,
    location: 'Philippines',
    description:
      'Developed and maintained multi-tenant enterprise resource planning (ERP) web applications serving business operations across accounting, logistics, inventory, human resources, and education.',
    responsibilities: [
      'Engineered full-stack ERP features using Java, Spring Boot, Hibernate / JPA, JSP, JavaScript, and Bootstrap.',
      'Contributed to Financial Accounting, Trucking & Inventory Management, HRIS, School Management, and Loan Management modules.',
      'Maintained and optimized MySQL relational databases, queries, and reporting templates built with JasperReports.',
      'Collaborated within Agile development teams on sprint deliverables, code reviews, and onboarding support for junior developers.',
    ],
    technologies: ['Java', 'Spring Boot', 'Hibernate / JPA', 'JSP', 'MySQL', 'JasperReports', 'JavaScript', 'Bootstrap'],
    relatedProjects: [
      {
        label: 'Eulap Enterprise ERP',
        slug: 'eulap-enterprise-erp',
      },
    ],
  },
  {
    id: 'lariosa-clinic',
    organization: 'Lariosa Clinic & Hospital Inc.',
    position: 'IT Staff',
    employmentType: 'Full-Time Employment',
    period: 'July 2019 – November 2020',
    isCurrent: false,
    location: 'South Cotabato, Philippines',
    description:
      'Supported hospital IT operations, workstation and network reliability, PhilHealth claims encoding, and patient billing coordination.',
    responsibilities: [
      'Maintained hospital servers, local networks, and clinical workstations to support day-to-day operational continuity.',
      'Handled digital encoding, verification, and reporting for PhilHealth insurance claim submissions.',
      'Coordinated patient billing records between admissions and the billing department for accurate processing.',
      'Resolved hardware, software, and network issues across clinical and administrative units.',
    ],
    technologies: ['IT Infrastructure', 'Network Diagnostics', 'PhilHealth Claims Systems', 'Hospital Billing Workflows'],
    relatedProjects: [],
  },
];
