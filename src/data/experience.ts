import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'south-cotabato',
    organization: 'Provincial Capitol of South Cotabato',
    position: 'Computer Programmer',
    employmentType: 'Job Order → Regular Plantilla',
    period: 'October 2024 – Present',
    isCurrent: true,
    location: 'South Cotabato, Philippines',
    description:
      'Developing and maintaining the South Cotabato One Health Information System (SCOHIS), supporting public-sector healthcare operations across citizen registration, clinical triage, supply inventory, inter-facility referrals, and standards-aligned interoperability.',
    employmentPhases: [
      {
        label: 'Job Order Employment',
        period: 'Initial Appointment (Starting October 2024)',
        summary:
          'Joined the Provincial Capitol development team under Job Order status to build and maintain core SCOHIS healthcare, inventory, and reporting modules.',
      },
      {
        label: 'Regular Plantilla Appointment',
        period: 'Transitioned to Regular Status – Present',
        summary:
          'Transitioned from Job Order to a regular plantilla Computer Programmer appointment with ongoing responsibility for SCOHIS application engineering, database architecture, and interoperability alignment.',
      },
    ],
    responsibilities: [
      'Coordinate with government healthcare units, IT colleagues, and domain stakeholders to translate public health workflows into dependable software features.',
      'Maintain day-to-day operational modules for hospital and facility staff across clinical, registry, and supply management units.',
      'Participate in UP Manila Standards and Interoperability Lab (SILab) orientations to align local health data workflows with national Universal Health Care (UHC) frameworks.',
      'Support ongoing enhancements, defect resolution, and reporting accuracy for production healthcare operations.',
    ],
    technicalContributions: [
      'Build and maintain modular backend and web application components using C#, ASP.NET Core / .NET Framework, and ASP.NET MVC.',
      'Contribute to SCOHIS modules including Central Supply, Request Slip, Stock Adjustment, Inventory Transfer, Inventory Reports, ER Triage, Patient Registration, Patient Registry, Referral routing, and facility/department transfers.',
      'Design and optimize SQL Server relational schemas, T-SQL queries, and stored procedures for transactional integrity and reporting.',
      'Implement REST API integrations and Crystal Reports outputs to support cross-module communication and facility-level documentation.',
    ],
    technologies: [
      'C#',
      'ASP.NET Core',
      'ASP.NET MVC',
      'SQL Server',
      'REST APIs',
      'JavaScript',
      'Crystal Reports',
    ],
    relatedProjects: [
      {
        label: 'South Cotabato One Health Information System',
        slug: 'south-cotabato-one-health-information-system',
        context: 'Government Health System',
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
      'Worked as part of the engineering team developing and maintaining Eulap’s multi-tenant enterprise resource planning (ERP) web applications serving business operations across accounting, logistics, inventory, human resources, education, and lending.',
    responsibilities: [
      'Collaborated within Agile development teams to deliver scheduled ERP features, maintenance updates, and client-requested enhancements.',
      'Participated in sprint planning, code reviews, and technical onboarding support for junior developers.',
      'Supported multi-industry ERP deployments across Financial Accounting, Trucking & Inventory Management, HRIS, School Management, and Loan Management domains.',
      'Troubleshot production defects and data discrepancies across transactional business modules.',
    ],
    technicalContributions: [
      'Engineered full-stack ERP features for Eulap’s web platform using Java, Spring Boot, Hibernate / JPA, JSP, JavaScript, and Bootstrap.',
      'Implemented and maintained business workflows across Financial Accounting ledgers, Trucking & Inventory tracking, HRIS records, School Management portals, and Loan Management processing.',
      'Maintained and tuned MySQL relational schemas and queries to support multi-tenant transactional workloads.',
      'Built and updated printable and exportable operational and financial reports using JasperReports.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Hibernate / JPA',
      'JSP',
      'MySQL',
      'JasperReports',
      'JavaScript',
      'Bootstrap',
    ],
    relatedProjects: [
      {
        label: 'Eulap Enterprise ERP',
        slug: 'eulap-enterprise-erp',
        context: 'Employer ERP Platform',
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
      'Supported hospital IT infrastructure, workstation and network reliability, PhilHealth claims processing, and patient billing coordination across clinical and administrative units.',
    responsibilities: [
      'Maintained hospital servers, local networks, and clinical workstations to support daily hospital operations.',
      'Handled digital encoding, verification, and reporting for PhilHealth insurance claim submissions.',
      'Coordinated patient billing records between admissions and the billing department to keep accounts accurate.',
      'Responded to hardware, software, and network issues across clinical and administrative departments.',
    ],
    technicalContributions: [
      'Performed routine server, workstation, and local area network diagnostics and troubleshooting to minimize clinical downtime.',
      'Managed structured PhilHealth claims encoding workflows and submission tracking reports.',
      'Assisted with billing data reconciliation and internal IT documentation for hospital operations.',
    ],
    technologies: [
      'IT Infrastructure',
      'Network Diagnostics',
      'PhilHealth Claims Processing',
      'Hospital Billing Workflows',
    ],
    relatedProjects: [],
  },
];
