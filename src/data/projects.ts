import type { ProjectItem, ProjectCategory } from '@/types/portfolio';

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Enterprise Systems',
  'Websites',
  'Web Applications',
  'Developer Tools',
  'Personal Projects',
];

export interface ProjectSectionGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  featuredCards?: boolean;
  slugs: string[];
}

export const PROJECT_SECTIONS: ProjectSectionGroup[] = [
  {
    id: 'featured-case-studies',
    eyebrow: 'Technical Case Studies',
    title: 'Featured Engineering Case Studies',
    description:
      'In-depth architectural breakdowns covering public-sector healthcare engineering, independent full-stack product development, and local-first developer tooling.',
    featuredCards: true,
    slugs: [
      'south-cotabato-one-health-information-system',
      'paypulse',
      'json-kit',
    ],
  },
  {
    id: 'websites-showcases',
    eyebrow: 'Website Demonstrations',
    title: 'Website Demonstrations & Booking Showcases',
    description:
      'Interactive sample websites and direct booking flows spanning event rentals, pickleball clubs, boutique hospitality, streetwear commerce, and car rental fleets.',
    slugs: [
      'casa-gather-rentals',
      'verde-court-club',
      'balai-narra-resort',
      'jk-collection',
      'lakbay-motors',
    ],
  },
  {
    id: 'additional-engineering',
    eyebrow: 'Enterprise & Experiments',
    title: 'Additional Enterprise Work & Experiments',
    description:
      'Prior enterprise ERP engineering tenure and standalone open-source web experiments.',
    slugs: ['eulap-enterprise-erp', 'amortiflow'],
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: 'south-cotabato-one-health-information-system',
    name: 'South Cotabato One Health Information System',
    shortTitle: 'SCOHIS (One Health)',
    tagline:
      'Enterprise provincial health information platform supporting clinical intake, patient registry, inter-facility referrals, and central supply workflows.',
    shortDescription:
      'Provincial healthcare platform built on ASP.NET Core API, ASP.NET MVC/Razor, EF Core, and SQL Server—covering Central Supply, ER Triage, Patient Registration, Patient Registry, Referral routing, and UHC/SILab interoperability.',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    status: 'Production Deployment',
    featured: true,
    isCaseStudy: true,
    featuredRank: '01',
    featuredCategory: 'Enterprise Healthcare Information System',
    featuredPositioning: 'Professional Enterprise Contribution',
    confidentialityNote:
      'Presented at an architectural and functional level to respect government healthcare confidentiality. No patient records, government credentials, private endpoints, secrets, or restricted internal details are disclosed.',
    technologies: [
      'C#',
      'ASP.NET Core API',
      'ASP.NET MVC / Razor',
      'EF Core',
      'SQL Server',
      'REST APIs',
      'Crystal Reports',
      'JavaScript',
    ],
    visualAccent: 'cyan',
    caseStudy: {
      overview:
        'The South Cotabato One Health Information System (SCOHIS) is an enterprise health information platform developed for the Provincial Capitol of South Cotabato. It unifies core clinical intake, emergency triage, longitudinal patient registry, inter-facility referral routing, and central supply inventory workflows across participating provincial health facilities.',
      context:
        'Public health facilities coordinate tightly coupled clinical and operational workflows across emergency departments, admissions, records units, and supply rooms. Without a unified information system, patient handoffs between facilities, inventory tracking across departments, and operational reporting rely on fragmented processes that are difficult to audit and standardize under national Universal Health Care (UHC) directives.',
      objectives: [
        'Support end-to-end clinical intake, ER triage, patient registration, longitudinal patient registry, and inter-facility referral workflows within a unified platform.',
        'Provide structured Central Supply inventory management—covering request slips, stock adjustments, inventory transfers, and operational reporting—with clear relational auditability.',
        'Maintain a clean separation between server-rendered web workflows, ASP.NET Core REST API services, and relational SQL Server persistence via EF Core.',
        'Align data structures and API contracts incrementally with national UHC and UP Manila Standards and Interoperability Lab (SILab) health information exchange guidance.',
      ],
      role: 'Computer Programmer (Job Order → Regular Plantilla Appointment, October 2024 – Present)',
      responsibilitiesSummary:
        'Working as part of the Provincial Capitol of South Cotabato development team, I build and maintain full-stack and backend modules across clinical intake, referral routing, and central supply workflows while coordinating with fellow engineers and domain stakeholders.',
      ownershipBreakdown: {
        myContributions: [
          'Developed and maintained Central Supply modules including Request Slip, Stock Adjustment, Inventory Transfer, and Inventory Reports.',
          'Implemented and refined clinical intake and patient-routing workflows across ER Triage, Patient Registration, Patient Registry, Referral routing, and facility/department transfers.',
          'Authored and tuned ASP.NET Core API endpoints, ASP.NET MVC/Razor views, EF Core data access logic, SQL Server schemas, queries, stored procedures, and Crystal Reports outputs.',
          'Participated in UP Manila SILab interoperability orientations to align local data models and API contracts with national UHC standards.',
        ],
        teamResponsibilities: [
          'Collaborative engineering across the provincial IT development team covering shared platform infrastructure, authentication, and additional hospital modules.',
          'Coordination with facility administrators, clinical staff, and provincial health stakeholders on workflow validation and rollout.',
          'Server administration, internal network security, database operations, and multi-facility deployment management.',
        ],
        systemCapabilities: [
          'Provincial-scale health information platform unifying clinical registration, emergency triage, and patient registry data.',
          'Inter-facility referral and departmental transfer tracking across participating public health units.',
          'Centralized supply chain workflows with inventory movement tracking and operational reporting.',
          'API-ready architecture designed to support standards-based health information exchange.',
        ],
      },
      contributions: [
        'Implemented full-stack features across Central Supply (Request Slip, Stock Adjustment, Inventory Transfer, and Inventory Reports) to keep stock movements traceable across departments.',
        'Contributed to ER Triage, Patient Registration, Patient Registry, Referral routing, and facility/department transfer workflows across the ASP.NET MVC/Razor frontend and ASP.NET Core API layer.',
        'Designed and optimized SQL Server tables, queries, stored procedures, and EF Core mappings to preserve relational integrity across clinical and inventory transactions.',
        'Built and maintained Crystal Reports templates for operational supply and facility reporting.',
        'Participated in UP Manila Standards and Interoperability Lab (SILab) orientations to help align API payloads and data structures with national UHC interoperability frameworks.',
      ],
      architecture:
        'SCOHIS follows a layered .NET enterprise architecture pairing an ASP.NET MVC / Razor web frontend with ASP.NET Core REST API services, Entity Framework Core (EF Core) for structured data access, and Microsoft SQL Server for relational persistence and reporting. Domain modules separate clinical intake, patient registry, referral routing, and central supply operations while exposing clear API boundaries for inter-facility workflows and evolving UHC health information exchange.',
      architectureHighlights: [
        {
          label: 'Presentation Layer',
          detail:
            'ASP.NET MVC / Razor views with JavaScript interactivity tailored for clinical intake, triage desks, referral coordinators, and supply staff.',
        },
        {
          label: 'Service & API Layer',
          detail:
            'ASP.NET Core REST APIs encapsulating domain validation, referral routing rules, and standards-aligned integration contracts.',
        },
        {
          label: 'Data & Reporting Layer',
          detail:
            'EF Core ORM paired with normalized Microsoft SQL Server schemas, stored procedures, and Crystal Reports for operational outputs.',
        },
      ],
      architectureDiagram: 'scohis',
      keyFeatures: [
        'Central Supply & Request Slip processing',
        'Stock Adjustment, Inventory Transfer & Inventory Reports',
        'ER Triage & Patient Registration',
        'Patient Registry & Inter-facility Referral Routing',
        'Facility & Department Transfer workflows',
        'API-ready interoperability aligned with UHC / SILab standards',
      ],
      structuredFeatures: [
        {
          title: 'Central Supply & Inventory Workflows',
          description:
            'Request Slip submission, Stock Adjustment recording, inter-unit Inventory Transfers, and operational Inventory Reports backed by transactional SQL Server persistence.',
        },
        {
          title: 'ER Triage & Patient Registration',
          description:
            'Structured emergency intake and patient registration workflows supporting rapid capture of clinical intake data at the point of care.',
        },
        {
          title: 'Patient Registry & Referral Routing',
          description:
            'Centralized patient registry lookup paired with inter-facility referral routing and facility/department transfer tracking.',
        },
        {
          title: 'Healthcare Interoperability Readiness',
          description:
            'API-ready service boundaries and data modeling aligned incrementally with national Universal Health Care (UHC) and UP Manila SILab standards.',
        },
      ],
      challenges: [
        'Coordinating interconnected clinical intake, referral, and supply workflows across multiple departments without disrupting active facility operations.',
        'Preserving strict relational data integrity and auditability across inventory transfers, stock adjustments, and patient routing records.',
        'Bridging established operational modules with evolving national health information exchange (UHC / SILab) standards.',
      ],
      engineeringDecisions: [
        'Organized modules around explicit operational domains (Central Supply, ER Triage, Patient Registry, Referrals) so feature updates remain isolated and maintainable.',
        'Used normalized SQL Server schemas, EF Core data models, and explicit transaction boundaries to safeguard stock balances and transfer histories.',
        'Kept ASP.NET Core API contracts decoupled from Razor view logic to support gradual interoperability expansion without rewriting core workflows.',
      ],
      outcome:
        'Actively deployed in provincial health operations at the Provincial Capitol of South Cotabato, supporting day-to-day patient registration, ER triage, referral routing, and central supply workflows while continuing to mature toward standards-aligned health information exchange.',
      currentStatusDetail:
        'Active production system under ongoing enhancement by the Provincial Capitol of South Cotabato engineering team.',
      stackGroups: [
        { label: 'Backend & API', items: ['C#', 'ASP.NET Core API', 'REST APIs'] },
        { label: 'Frontend', items: ['ASP.NET MVC', 'Razor Views', 'JavaScript'] },
        { label: 'Data & Reporting', items: ['EF Core', 'SQL Server', 'T-SQL / Stored Procedures', 'Crystal Reports'] },
        { label: 'Interoperability', items: ['UHC / UP Manila SILab Alignment'] },
      ],
      visualCaption:
        'High-level non-confidential architecture of SCOHIS showing ASP.NET MVC/Razor presentation, ASP.NET Core API domain modules, EF Core + SQL Server persistence, Crystal Reports, and UHC/SILab interoperability boundaries.',
      relatedSlugs: ['eulap-enterprise-erp', 'paypulse', 'json-kit'],
    },
  },
  {
    slug: 'eulap-enterprise-erp',
    name: 'Eulap Enterprise ERP',
    shortTitle: 'Eulap ERP',
    tagline: 'Multi-tenant enterprise resource planning suite across accounting, logistics, HR, and education.',
    shortDescription:
      'Web-based ERP platform integrating Financial Accounting, Trucking & Inventory Management, HRIS, School Management, and Loan Management modules.',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    status: 'Enterprise SaaS',
    featured: false,
    confidentialityNote:
      'Client names and proprietary business figures are omitted to respect organizational confidentiality.',
    technologies: ['Java', 'Spring Boot', 'Hibernate / JPA', 'JSP', 'MySQL', 'JasperReports', 'JavaScript', 'Bootstrap'],
    visualAccent: 'blue',
    caseStudy: {
      overview:
        'A multi-tenant enterprise resource planning web platform developed at Eulap to manage core business operations across multiple industries, including finance, logistics, human resources, and academic institutions.',
      context:
        'Mid-to-large organizations often operate across disconnected spreadsheets and standalone tools for accounting, inventory, fleet logistics, and HR. A unified ERP suite centralizes transactions, approvals, and statutory reporting.',
      objectives: [
        'Deliver maintainable web modules tailored to accounting, logistics, HRIS, school management, and loan processing workflows.',
        'Maintain reliable relational data integrity across high-volume transactional MySQL databases.',
        'Provide structured printable and exportable operational reports through JasperReports.',
      ],
      role: 'Computer Programmer II (September 2021 – September 2024)',
      contributions: [
        'Developed and maintained full-stack ERP features using Java, Spring Boot, Hibernate / JPA, JSP, JavaScript, and Bootstrap.',
        'Contributed to Financial Accounting, Trucking & Inventory Management, HRIS, School Management Systems, and Loan Management modules.',
        'Tuned MySQL queries and maintained relational schemas to keep transactional modules responsive.',
        'Built and updated JasperReports templates for operational and financial reporting, and collaborated in Agile sprints and code reviews.',
      ],
      architecture:
        'Layered Java and Spring web application architecture using Hibernate / JPA for ORM persistence against MySQL, server-rendered JSP views with Bootstrap/JavaScript interactivity, and JasperReports for document generation.',
      keyFeatures: [
        'Financial Accounting workflows and structured reporting',
        'Trucking & Inventory Management modules',
        'Human Resource Information System (HRIS)',
        'School Management System portals',
        'Loan Management processing workflows',
        'Automated JasperReports output generation',
      ],
      challenges: [
        'Supporting diverse business rules across multiple industry verticals within a shared ERP codebase.',
        'Ensuring transactional consistency and acceptable query performance on large relational datasets.',
      ],
      engineeringDecisions: [
        'Followed layered service/repository patterns in Spring and Hibernate to keep domain logic testable and reusable across modules.',
        'Applied targeted MySQL indexing and query optimization for reporting and ledger views.',
      ],
      outcome:
        'Supported multi-year production ERP delivery across multiple client verticals during a three-year engineering tenure at Eulap.',
      visualCaption:
        'Abstract architectural diagram of multi-module ERP services sharing a relational MySQL persistence layer.',
      relatedSlugs: ['south-cotabato-one-health-information-system', 'paypulse', 'json-kit'],
    },
  },
  {
    slug: 'paypulse',
    name: 'PayPulse',
    shortTitle: 'PayPulse',
    tagline:
      'Independently developed payroll and organization management platform built with React 19, TypeScript, Express, Supabase, and PostgreSQL.',
    shortDescription:
      'Independent full-stack software product for structured organization management, role-scoped authentication, relational PostgreSQL modeling, and incremental payroll workflow administration.',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    status: 'Active Development',
    featured: true,
    isCaseStudy: true,
    featuredRank: '02',
    featuredCategory: 'Independent Software Product',
    featuredPositioning: 'Independent Product Development',
    confidentialityNote:
      'Private infrastructure details, environment credentials, and internal security configurations are intentionally excluded. Feature maturity is transparently labeled across implemented, partially implemented, and planned modules.',
    technologies: [
      'React 19',
      'TypeScript',
      'Express',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    visualAccent: 'slate',
    caseStudy: {
      overview:
        'PayPulse is an independently developed full-stack web application designed to bring structure to organization management, employee record administration, and payroll workflows. Built with React 19, TypeScript, Express, Supabase, PostgreSQL, and Tailwind CSS, it focuses on clean relational data modeling, clear role boundaries, and maintainable administrative workflows.',
      context:
        'Small and mid-sized organizations frequently manage employee records, department structures, and recurring payroll preparation across error-prone spreadsheets. Building a reliable product in this domain requires disciplined relational modeling, organization-scoped access control, and a transparent architecture before scaling into complex statutory payroll automation.',
      objectives: [
        'Establish a type-safe full-stack foundation separating the React 19 client workspace, Express backend API, and PostgreSQL persistence layer.',
        'Implement organization-scoped authentication and membership management using Supabase Auth and relational access boundaries.',
        'Model core organizational entities (organizations, units/departments, roles, and employee profiles) cleanly in PostgreSQL before layering payroll computation workflows.',
        'Build payroll-related workflows incrementally with explicit separation between implemented foundations, in-progress modules, and planned capabilities.',
      ],
      role: 'Independent Full-Stack Software Engineer (Solo Product Author)',
      responsibilitiesSummary:
        'Sole engineer responsible for product architecture, PostgreSQL schema design, Express API implementation, Supabase authentication integration, security boundaries, and the React 19 + Tailwind CSS frontend.',
      contributions: [
        'Architected the full-stack application with a React 19 + TypeScript + Tailwind CSS frontend communicating with a structured Express API and Supabase-hosted PostgreSQL database.',
        'Integrated Supabase authentication and session verification middleware in Express to protect organization-scoped API routes.',
        'Designed normalized PostgreSQL tables for organizations, user memberships, roles, departments, and employee profiles with explicit foreign-key constraints.',
        'Implemented organization management views and foundational employee record workflows while structuring payroll period and compensation schemas for iterative expansion.',
        'Applied security-first practices including server-side input validation, least-privilege organization scoping, and strict separation of client credentials from server secrets.',
      ],
      architecture:
        'PayPulse uses a three-tier web architecture: a React 19 and TypeScript single-page application styled with Tailwind CSS, an Express backend API handling business rules, request validation, and authorization checks, and Supabase providing authentication alongside a relational PostgreSQL database. Sensitive mutations and organization-level authorization are enforced server-side rather than trusting client state.',
      architectureHighlights: [
        {
          label: 'Frontend Workspace',
          detail:
            'React 19, TypeScript, and Tailwind CSS providing responsive organization administration views and typed API client contracts.',
        },
        {
          label: 'Express Backend API',
          detail:
            'Modular Express route handlers, authentication middleware, input validation, and domain logic separating UI concerns from database operations.',
        },
        {
          label: 'Supabase & PostgreSQL',
          detail:
            'Supabase Auth for identity and session management paired with a normalized PostgreSQL schema enforcing relational integrity across organizations and employees.',
        },
      ],
      architectureDiagram: 'paypulse',
      keyFeatures: [
        'Authentication and session handling powered by Supabase Auth and Express middleware (Implemented)',
        'Organization creation, unit/department structure, and membership role boundaries (Implemented)',
        'Normalized PostgreSQL relational schema for organizations and employee records (Implemented)',
        'Payroll period setup and compensation/deduction structure modeling (Partially Implemented)',
        'Automated payslip generation, statutory tax/contribution rulesets, and multi-step payroll approvals (Planned)',
      ],
      structuredFeatures: [
        {
          title: 'Authentication & Session Security',
          description:
            'User sign-in, session management via Supabase Auth, and Express API token verification middleware protecting administrative endpoints.',
          status: 'Implemented',
        },
        {
          title: 'Organization & Structure Management',
          description:
            'Multi-organization workspace modeling, department/unit administration, and role-scoped membership boundaries.',
          status: 'Implemented',
        },
        {
          title: 'Relational PostgreSQL Schema & Employee Records',
          description:
            'Normalized PostgreSQL tables on Supabase capturing organization profiles, employee records, and referential integrity constraints.',
          status: 'Implemented',
        },
        {
          title: 'Payroll Period & Compensation Workflows',
          description:
            'Foundational data models and administrative workflows for pay periods, earnings/deduction structures, and draft payroll preparation.',
          status: 'Partially Implemented',
        },
        {
          title: 'Audit Trail & Administrative Summaries',
          description:
            'Structured change tracking and summary views for reviewing organization and payroll configuration updates.',
          status: 'Partially Implemented',
        },
        {
          title: 'Automated Payslips & Statutory Computation',
          description:
            'End-to-end automated payslip export, localized statutory tax/contribution calculation rulesets, and multi-stage approval workflows.',
          status: 'Planned',
        },
      ],
      challenges: [
        'Designing multi-organization relational schemas in PostgreSQL so tenant boundaries remain unambiguous as payroll entities grow in complexity.',
        'Balancing rapid solo iteration with strict security discipline around authentication, role scoping, and server-side validation.',
        'Keeping payroll domain models flexible enough to support varying pay frequencies and deduction rules without over-engineering early milestones.',
      ],
      engineeringDecisions: [
        'Paired Supabase Auth and PostgreSQL with an explicit Express API layer so business rules, validation, and authorization stay centralized and testable on the server.',
        'Used strict TypeScript across client and API layers to keep request/response contracts aligned as schemas evolve.',
        'Prioritized core identity, organization boundaries, and relational employee modeling before implementing automated payroll calculation engines.',
      ],
      outcome:
        'Currently in active independent development (pre-production). Core application architecture, Supabase authentication, organization management, and foundational PostgreSQL schemas are implemented; payroll run preparation is partially implemented, while automated payslip generation and statutory calculation modules remain planned.',
      currentStatusDetail:
        'Pre-production independent software product — no live commercial deployment or production payroll processing claims are made at this stage.',
      stackGroups: [
        { label: 'Frontend', items: ['React 19', 'TypeScript', 'Tailwind CSS'] },
        { label: 'Backend API', items: ['Express', 'Node.js', 'REST APIs'] },
        { label: 'Auth & Database', items: ['Supabase', 'PostgreSQL'] },
      ],
      visualCaption:
        'System architecture of PayPulse showing the React 19 + TypeScript client, Express API with auth/validation middleware, and Supabase Auth + PostgreSQL relational data platform.',
      relatedSlugs: ['south-cotabato-one-health-information-system', 'json-kit', 'eulap-enterprise-erp'],
    },
  },
  {
    slug: 'json-kit',
    name: 'JSON Kit',
    shortTitle: 'JSON Kit',
    tagline:
      'Local-first, offline-ready browser studio for formatting, validating, exploring, diffing, and transforming JSON with zero backend persistence.',
    shortDescription:
      'Open-source, local-first developer toolkit featuring a multi-tab Monaco Editor, Ajv Draft 2020-12 schema validation, virtualized Tree/Table views, JSON diffing, format converters, and code generation.',
    category: 'Developer Tools',
    categories: ['Developer Tools', 'Web Applications', 'Personal Projects'],
    status: 'Open Source PWA',
    featured: true,
    isCaseStudy: true,
    featuredRank: '03',
    featuredCategory: 'Developer Productivity Tool',
    featuredPositioning: 'Independent Developer Tool',
    technologies: [
      'React 19',
      'TypeScript',
      'Monaco Editor',
      'Zustand',
      'Tailwind CSS',
      'Ajv',
      'TanStack Virtual',
      'Vite PWA',
      'Vitest',
      'Playwright',
    ],
    links: {
      github: 'https://github.com/jKyle08/jk-json-studio',
    },
    visualAccent: 'cyan',
    caseStudy: {
      overview:
        'JSON Kit (jk-json-studio) is an open-source, local-first, offline-ready Progressive Web Application (PWA) built for developers who inspect, validate, compare, and transform JSON payloads daily. Every operation—from Monaco code editing and JSON Schema validation to diffing and format conversion—executes entirely inside the browser with zero backend persistence.',
      context:
        'Engineers frequently paste API responses, configuration files, and internal payloads into web-based JSON tools. Many existing utilities transmit payloads to remote servers, freeze on large nested documents, or force developers to jump between separate websites for formatting, schema validation, diffing, format conversion, and type generation.',
      objectives: [
        'Guarantee a 100% local-first, privacy-conscious architecture where JSON payloads never leave the browser and no backend database exists.',
        'Deliver a fast, developer-focused workspace combining formatting, validation, exploration, diffing, conversion, and code generation in one cohesive UI.',
        'Keep large, deeply nested JSON documents responsive through virtualized Tree and Table rendering.',
        'Publish the tool as an offline-capable open-source PWA backed by automated unit and end-to-end tests.',
      ],
      role: 'Creator & Engineer (Independent Open-Source Author)',
      responsibilitiesSummary:
        'Designed, engineered, tested, and published the entire client-side application, state architecture, processing utilities, UI layout, and PWA configuration.',
      contributions: [
        'Built a multi-tab Monaco Editor workspace supporting strict JSON and JSONC modes, split view, formatting, minification, and recursive key sorting.',
        'Implemented virtualized Tree and Table explorers powered by TanStack Virtual with JSON Pointer and JSONPath search, filtering, and CSV export.',
        'Engineered Side-by-Side, Unified, and Tree JSON diff modes with array matching and path-ignore options.',
        'Integrated Ajv Draft 2020-12 JSON Schema validation, bidirectional YAML/CSV/XML converters with XXE/DOCTYPE safeguards, TypeScript/C#/Java code generators, and deterministic mock data generation.',
        'Configured offline-ready Vite PWA packaging and automated verification using Vitest and Playwright.',
      ],
      architecture:
        'JSON Kit is a strictly client-only React 19 and TypeScript SPA bundled as an offline-ready Vite PWA. Workspace tabs and preferences live in Zustand state, code editing runs inside Monaco Editor, large hierarchical structures render lazily through TanStack Virtual, and all parsing, validation (Ajv Draft 2020-12), diffing, conversion, and code generation execute locally in the browser runtime with zero network calls for user payloads.',
      architectureHighlights: [
        {
          label: 'Zero-Persistence Privacy Boundary',
          detail:
            'No backend API, no external document upload, and no remote storage—all payload processing stays strictly inside the local browser session.',
        },
        {
          label: 'Modular Client Processing Engines',
          detail:
            'Independent local modules for formatting/validation, Ajv Draft 2020-12 schema checking, structural diffing, YAML/CSV/XML conversion, and TS/C#/Java code generation.',
        },
        {
          label: 'High-Volume UI Virtualization',
          detail:
            'TanStack Virtual powers the Tree and Table explorers so deeply nested or large arrays stay interactive without DOM bloat.',
        },
      ],
      architectureDiagram: 'json-kit',
      keyFeatures: [
        'Multi-tab Monaco Editor with JSON / JSONC, formatting, minification, and recursive key sorting',
        'Virtualized Tree View and Table View with JSONPath / JSON Pointer search and CSV export',
        'Side-by-Side, Unified, and Tree JSON Diff engine with array matching and path-ignore options',
        'Ajv Draft 2020-12 JSON Schema Validator',
        'Bidirectional JSON ↔ YAML / CSV / XML converters with XXE/DOCTYPE protection',
        'Code Generator for TypeScript, C#, and Java plus schema-driven deterministic mock data generation',
        'Offline-ready Vite PWA with zero backend persistence',
      ],
      structuredFeatures: [
        {
          title: 'Multi-Tab Monaco Editor & Formatter',
          description:
            'Strict JSON and JSONC modes, split view, one-click formatting, minification, and recursive key sorting for predictable diffs.',
        },
        {
          title: 'Ajv Draft 2020-12 Schema Validation',
          description:
            'Client-side JSON Schema validation surfacing precise structural and type diagnostics directly in the workspace.',
        },
        {
          title: 'Virtualized Tree & Table Explorers',
          description:
            'TanStack Virtual-backed Tree and Table views with JSONPath / JSON Pointer search, filtering, and CSV export for large payloads.',
        },
        {
          title: 'Multi-Mode JSON Diff Engine',
          description:
            'Side-by-Side, Unified, and Tree comparison modes supporting array matching and path-ignore rules.',
        },
        {
          title: 'Safe Format Converters & Code Generation',
          description:
            'Bidirectional JSON ↔ YAML, CSV, and XML converters (with XXE/DOCTYPE safeguards), plus TypeScript, C#, and Java type generators and deterministic mock data generation.',
        },
        {
          title: 'Local-First Privacy & Offline PWA',
          description:
            '100% browser-based execution with zero backend persistence and offline-ready Vite PWA packaging.',
        },
      ],
      challenges: [
        'Maintaining smooth scrolling and search responsiveness across large, deeply nested JSON documents in Tree and Table views.',
        'Handling malformed JSON/JSONC inputs and XML conversions safely without freezing the UI thread or introducing parser vulnerabilities.',
        'Organizing dense developer tooling (editor, tree, table, diff, schema, converters, codegen) into a clean, uncluttered interface.',
      ],
      engineeringDecisions: [
        'Adopted TanStack Virtual for Tree and Table explorers instead of naive recursive DOM rendering.',
        'Enforced a strict local-first, zero-persistence architecture so developers can safely inspect sensitive API payloads without external transmission.',
        'Added explicit XXE/DOCTYPE safeguards in XML conversion and verified critical workflows with Vitest unit tests and Playwright E2E tests.',
      ],
      outcome:
        'Published as an open-source, offline-ready developer productivity tool on GitHub (`jKyle08/jk-json-studio`), providing a unified local-first workspace for JSON editing, validation, diffing, conversion, and code generation.',
      currentStatusDetail:
        'Open-source release available on GitHub with local-first PWA support and Vitest + Playwright test coverage.',
      stackGroups: [
        { label: 'Core App & State', items: ['React 19', 'TypeScript', 'Zustand', 'Tailwind CSS'] },
        { label: 'Editor & Rendering', items: ['Monaco Editor', 'TanStack Virtual'] },
        { label: 'Validation & Packaging', items: ['Ajv (Draft 2020-12)', 'Vite PWA'] },
        { label: 'Testing', items: ['Vitest', 'Playwright'] },
      ],
      visualCaption:
        'Client-only local-first architecture of JSON Kit inside the browser sandbox—combining Monaco Editor, Zustand workspace state, processing engines, virtualized explorers, and offline PWA packaging with zero backend persistence.',
      relatedSlugs: ['paypulse', 'south-cotabato-one-health-information-system', 'amortiflow'],
    },
  },
  {
    slug: 'amortiflow',
    name: 'AmortiFlow',
    shortTitle: 'AmortiFlow',
    tagline: 'Loan amortization and prepayment simulation web application with schedule analytics.',
    shortDescription:
      'Interactive financial simulation tool for modeling loan amortization schedules, multi-tier extra principal strategies, lump-sum prepayments, and interest savings.',
    category: 'Personal Projects',
    categories: ['Personal Projects', 'Web Applications'],
    status: 'Open Source Web App',
    featured: false,
    technologies: ['JavaScript', 'HTML', 'CSS', 'Financial Modeling', 'Chart.js', 'CSV / PDF Export'],
    links: {
      github: 'https://github.com/jKyle08/amortiflow',
      live: 'https://jkyle08.github.io/amortiflow/',
    },
    visualAccent: 'blue',
    caseStudy: {
      overview:
        'AmortiFlow is an open-source web application built to model loan repayment schedules and compare how recurring extra principal payments, annual bonuses, repricing cycles, and lump-sum prepayments impact total interest and payoff timelines.',
      context:
        'Standard loan calculators only show a static monthly payment. Borrowers evaluating prepayment strategies need a clear way to simulate recurring extra payments, annual lump sums, and multi-year repricing scenarios.',
      objectives: [
        'Provide accurate, transparent amortization schedule calculations in the browser.',
        'Support multi-tier extra principal inputs (monthly, 13th-month annual, and custom lump-sum schedules).',
        'Visualize principal vs. interest progression and allow exporting schedules for offline review.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Implemented the amortization and compound interest calculation engine in ES6+ JavaScript.',
        'Built interactive controls for multi-tier extra principal allocations, repricing cycles, and scheduled lump-sum payments.',
        'Added interactive principal-vs-interest visualizations and JSON/CSV/print-ready export capabilities.',
      ],
      architecture:
        'Lightweight client-side web application using modular ES6+ JavaScript for financial state computation, interactive chart visualization, and client-side schedule serialization/export.',
      keyFeatures: [
        'Multi-tier extra principal simulator (monthly, annual 13th-month, periodic repricing)',
        'Custom scheduled lump-sum payment simulation',
        'Dynamic interest savings and payoff horizon forecasting',
        'Interactive amortization breakdown table and visual charts',
        'JSON state serialization, CSV export, and print-ready summary view',
      ],
      challenges: [
        'Ensuring consistent rounding and accurate schedule recalculation across combined recurring and one-time prepayments.',
      ],
      engineeringDecisions: [
        'Kept the calculation engine pure and deterministic in client-side JavaScript so scenario updates recalibrate instantaneously without server latency.',
      ],
      outcome:
        'Published as an open-source web application with a live deployment on GitHub Pages (`jkyle08.github.io/amortiflow`).',
      visualCaption:
        'Abstract curve illustrating accelerated loan payoff and interest reduction under extra-principal scenarios.',
    },
  },
  {
    slug: 'verde-court-club',
    name: 'Verde Court Club',
    shortTitle: 'Verde Court Club',
    tagline: 'Modern pickleball club showcase and hourly court booking web application.',
    shortDescription:
      'Sample pickleball club and court reservation web application featuring 4 court environments, Asia/Manila time-slot scheduling, automatic Off-Peak/Prime mixed-rate pricing, equipment add-ons, and direct WhatsApp/email concierge handoff.',
    category: 'Websites',
    categories: ['Websites', 'Web Applications', 'Personal Projects'],
    status: 'Live Sample Website',
    featured: false,
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Framer Motion',
      'Responsive Design',
      'Netlify',
    ],
    links: {
      live: 'https://splendorous-tanuki-3f5cd4.netlify.app/',
    },
    visualAccent: 'teal',
    caseStudy: {
      overview:
        'Verde Court Club ("Championship pickleball, booked by the hour.") is a sample boutique pickleball club showcase and interactive court reservation web application—combining editorial architectural design with a 3-step hourly booking workflow across 4 dedicated court environments.',
      context:
        'Sports clubs and recreational venues need a fast, transparent way for players to browse court surfaces, compare Off-Peak vs. Prime Lights hourly pricing, reserve multi-hour slots with gear rentals, and confirm play without navigating clunky legacy booking portals.',
      objectives: [
        'Present all 4 court environments (Indoor Pro, Covered Pavilion, Outdoor Floodlit, and Training & Drills) with clear specs, rates, and etiquette.',
        'Deliver a real-time client-side booking flow with Asia/Manila (GMT+8) slot availability, multi-hour selection, and automatic mixed-rate calculation across the 5:00 PM Prime cutoff.',
        'Support optional paddle and ball rental add-ons alongside an instant demo booking reference and prefilled WhatsApp/email club desk handoff.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Built the multi-page club web application spanning Club Home, Courts & Rates directory with URL-synced category filters, Court Detail & Booking pages, Photo Gallery, and Location & Club Desk.',
        'Implemented an interactive 3-step reservation flow featuring a 30-day Asia/Manila calendar, hourly slot grid (Open, Selected, Demo Hold, and Passed states), duration controls (1–4 hrs), and live Off-Peak/Prime split rate calculation.',
        'Added equipment rental add-ons (paddle rentals with player-cap validation and match/drill ball options), a filterable gallery with full-preview modal, and a scroll-adaptive navigation header.',
        'Created direct WhatsApp, email, and clipboard-copy inquiry handoffs on both the booking confirmation step and the Club Desk contact page.',
      ],
      architecture:
        'Client-side React SPA bundled with Vite and React Router, styled with Tailwind CSS and editorial typography (Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono), enhanced with Framer Motion transitions, and deployed on Netlify.',
      keyFeatures: [
        '4-court catalog (Indoor Pro, Covered Pavilion, Outdoor Floodlit, Training & Drills) with URL-synced category filtering',
        '3-step hourly court booking flow with 30-day Asia/Manila calendar and elapsed-slot detection',
        'Automatic Off-Peak (6 AM–5 PM) and Prime Lights (5 PM–10 PM) mixed-rate pricing calculator',
        'Paddle rental (capped per session) and match/drill ball add-on pricing',
        'Instant demo booking reference plus prefilled WhatsApp and email club desk handoff',
        'Filterable club photo gallery, court rules & etiquette guide, and scroll-adaptive navigation',
      ],
      challenges: [
        'Accurately handling mixed-rate hourly sessions that span the 5:00 PM Off-Peak-to-Prime transition while keeping slot availability and elapsed-hour states accurate in Asia/Manila time.',
        'Balancing a refined editorial club aesthetic with dense interactive booking controls across mobile and desktop viewports.',
      ],
      engineeringDecisions: [
        'Computed slot eligibility and mixed-rate breakdowns deterministically in client-side state so players see immediate pricing updates as they adjust court, start time, duration, and gear add-ons.',
        'Used URL query parameters for court category filters and paired the simulated reservation flow with prefilled WhatsApp/email handoffs for zero-backend hospitality operations.',
      ],
      outcome:
        'Deployed live on Netlify (`splendorous-tanuki-3f5cd4.netlify.app`) as a sample pickleball club showcase and hourly court booking web application.',
      visualCaption:
        'Abstract architectural layout representing multi-court pickleball scheduling, Off-Peak/Prime pricing logic, and club reservation flow.',
    },
  },
  {
    slug: 'jk-collection',
    name: 'JK Collection',
    shortTitle: 'JK Collection',
    tagline: 'Contemporary streetwear & merchandise showcase website with editorial lookbooks and curated collections.',
    shortDescription:
      'Sample merchandise and contemporary streetwear website featuring heavyweight architectural silhouettes, curated apparel collections, editorial lookbooks, and adaptive light/dark theming.',
    category: 'Websites',
    categories: ['Websites', 'Web Applications', 'Personal Projects'],
    status: 'Live Sample Website',
    featured: false,
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Responsive Design', 'Netlify'],
    links: {
      live: 'https://jk-collection-starter.netlify.app/',
    },
    visualAccent: 'teal',
    caseStudy: {
      overview:
        'JK Collection ("Wear Your Identity.") is a sample merchandise and contemporary streetwear website built to showcase curated apparel collections, heavyweight architectural silhouettes, and editorial lookbooks with a clean, brand-forward web experience.',
      context:
        'Apparel and merchandise brands rely on visually distinctive, fast-loading storefronts to present seasonal drops, editorial lookbooks, and product identity cleanly across desktop and mobile devices.',
      objectives: [
        'Deliver a polished sample merchandise website tailored for streetwear and apparel branding.',
        'Provide crisp visual hierarchy with preloaded hero imagery and responsive layouts across screen sizes.',
        'Support seamless dark and light theme switching with system preference detection and zero theme flicker.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Designed and developed the streetwear showcase interface with bold display typography and editorial collection layouts.',
        'Implemented flicker-free dark and light mode initialization with local preference persistence and OS theme fallback.',
        'Optimized hero campaign assets with WebP preloading, configured Open Graph social metadata, and deployed the site on Netlify.',
      ],
      architecture:
        'Client-side React and TypeScript SPA bundled with Vite and styled with Tailwind CSS, paired with an inline pre-paint theme resolver and deployed as a static web application on Netlify.',
      keyFeatures: [
        'Contemporary streetwear & merchandise storefront showcase',
        'Curated apparel collections and editorial lookbooks',
        'Flicker-free dark and light theme switching with preference persistence',
        'Preloaded WebP hero imagery and responsive mobile-first layout',
        'Open Graph and Twitter Card social preview metadata',
      ],
      challenges: [
        'Balancing bold editorial storefront aesthetics with fast initial load performance and consistent contrast across both light and dark modes.',
      ],
      engineeringDecisions: [
        'Added a lightweight inline theme script prior to hydration to apply the user or system theme immediately on first paint.',
        'Used Vite production bundling with preloaded WebP hero media on Netlify for responsive browsing.',
      ],
      outcome:
        'Deployed live on Netlify (`jk-collection-starter.netlify.app`) as a sample merchandise and contemporary streetwear website.',
      visualCaption:
        'Abstract editorial layout representing curated streetwear collections, lookbooks, and merchandise storefront presentation.',
    },
  },
  {
    slug: 'balai-narra-resort',
    name: 'Balai Narra Resort & Sanctuary',
    shortTitle: 'Balai Narra Resort',
    tagline: 'Luxury eco-resort showcase and inquiry-first direct booking web application.',
    shortDescription:
      'Sample hospitality and resort booking web application featuring multi-criteria accommodation filtering, a 3-step stay inquiry and pricing calculator, filterable gallery lightbox, and direct WhatsApp/email concierge handoff.',
    category: 'Websites',
    categories: ['Websites', 'Web Applications', 'Personal Projects'],
    status: 'Live Sample Website',
    featured: false,
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Framer Motion',
      'Responsive Design',
      'Netlify',
    ],
    links: {
      live: 'https://jk-resort-booking.netlify.app/',
    },
    visualAccent: 'cyan',
    caseStudy: {
      overview:
        'Balai Narra Resort & Sanctuary is a sample luxury eco-resort showcase and inquiry-first direct booking web application crafted for a boutique coastal forest sanctuary in El Nido, Palawan—combining editorial hospitality storytelling with interactive stay planning.',
      context:
        'Boutique resorts and private sanctuaries often prefer high-touch direct concierge inquiries over rigid third-party OTA widgets, while still giving prospective guests transparent nightly pricing, date selection, and rich visual exploration.',
      objectives: [
        'Present curated accommodations, sanctuary amenities, and destination storytelling in a calm, editorial hospitality interface.',
        'Enable guests to filter and sort accommodations by category, capacity, and nightly rate with URL-synced state.',
        'Provide an interactive multi-step stay inquiry flow with live rate calculation and frictionless WhatsApp/email concierge handoff.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Built the multi-page resort experience with route-level code splitting across Home, Accommodations Directory, Accommodation Details, Photo Gallery, and Location & Contact views.',
        'Implemented multi-criteria filtering and sorting across 8 accommodations and 6 unit categories (Villas, Cabins, Cottages, Heritage Kubos, Private Rooms, and Family Rooms) synced with URL query parameters.',
        'Engineered a 3-step booking inquiry builder featuring a custom calendar date picker, minimum-night validation, live service and eco-stewardship fee calculation, and pre-filled WhatsApp and email inquiry links.',
        'Created a 12-photo filterable gallery with a keyboard-accessible lightbox modal, interactive room photo switchers, embedded location map, and FAQ accordion.',
      ],
      architecture:
        'Client-side React SPA bundled with Vite and React Router using lazy-loaded routes, Tailwind CSS custom design tokens, Framer Motion scroll-triggered reveals, and zero-backend inquiry composition deployed on Netlify.',
      keyFeatures: [
        'Multi-criteria accommodation directory with category tabs, guest-capacity filter, and sorting synced to URL params',
        '3-step booking inquiry builder with custom date-range calendar, minimum-night rules, and live pricing breakdown',
        'Direct WhatsApp and email concierge inquiry handoff with structured stay summaries',
        '12-photo filterable resort gallery with full-screen keyboard-accessible lightbox',
        'Dedicated unit detail pages with photo switchers, amenities, policies, and cross-linked sanctuaries',
        'Location & Contact desk with embedded map, direct message composer, and FAQ accordion',
      ],
      challenges: [
        'Delivering a complete, trustworthy booking inquiry flow—including date validation, nightly rate math, and structured guest summaries—entirely client-side without backend overhead.',
        'Maintaining fast initial loads and smooth motion transitions while showcasing rich full-bleed resort photography across mobile and desktop viewports.',
      ],
      engineeringDecisions: [
        'Used React.lazy route code-splitting and URL-driven filter state so category deep-links and individual sanctuary pages load cleanly and remain shareable.',
        'Designed an inquiry-first handoff generating pre-populated WhatsApp and mailto payloads so boutique hospitality teams can manage confirmations directly.',
      ],
      outcome:
        'Deployed live on Netlify (`jk-resort-booking.netlify.app`) as a sample luxury resort showcase and direct booking inquiry web application.',
      visualCaption:
        'Abstract architectural layout representing coastal sanctuary accommodations, date-range inquiry flow, and curated hospitality gallery.',
    },
  },
  {
    slug: 'casa-gather-rentals',
    name: 'Casa Gather Rentals',
    shortTitle: 'Casa Gather Rentals',
    tagline: 'Event furniture & equipment rental showcase with turnkey packages and interactive quote builder.',
    shortDescription:
      'Sample event equipment rental web application featuring 4 turnkey guest packages, 14 à la carte catalog items across 6 categories, a 3-step multi-day quote builder with delivery tiers, and direct WhatsApp/email handoff.',
    category: 'Websites',
    categories: ['Websites', 'Web Applications', 'Personal Projects'],
    status: 'Live Sample Website',
    featured: false,
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Framer Motion',
      'Responsive Design',
      'Netlify',
    ],
    links: {
      live: 'https://jkeventrental.netlify.app/',
    },
    visualAccent: 'blue',
    caseStudy: {
      overview:
        'Casa Gather Rentals ("Curated event furniture, delivered and styled for every celebration.") is a sample event furniture and equipment rental web application for Makati & Metro Manila—enabling hosts and planners to choose turnkey guest packages or assemble a custom multi-day rental quote.',
      context:
        'Private hosts, wedding planners, and corporate organizers often face slow manual back-and-forth just to get an initial equipment rental estimate. Providing transparent daily rates, bundle savings, multi-day duration pricing, and delivery/setup tiers upfront streamlines event planning.',
      objectives: [
        'Offer dual browsing paths: 4 turnkey event packages (30 to 100 guests) with visible bundle savings alongside 14 à la carte rental items across 6 categories.',
        'Provide a guided 3-step quote builder supporting 1–7 day rental durations, live estimate breakdowns, and 3 delivery/setup tiers.',
        'Enable frictionless zero-backend inquiry handoff via prefilled WhatsApp, email, and clipboard-copy quote summaries.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Built the multi-page rental application spanning Home, Event Packages, Rental Catalog with 6 category filters and URL query params, Item Detail spec pages, Event Styling Gallery with modal lightbox, Quote Builder, and Showroom Contact.',
        'Implemented 4 turnkey event packages with itemized breakdowns, savings calculations, interactive per-item photo previews, and expandable optional add-on counters.',
        'Engineered a persistent floating quote bar and 3-step Quote Builder (Items & Dates, Event Details, Review & Confirm) featuring an interactive calendar picker, 1–7 day duration controls, and delivery/setup tier pricing.',
        'Added multi-photo item card carousels, quick-quantity presets on item spec pages, cross-sell pairing recommendations, and prefilled WhatsApp/email/clipboard quote export.',
      ],
      architecture:
        'Client-side React SPA bundled with Vite and React Router, styled with Tailwind CSS custom editorial tokens (Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono), enhanced with Framer Motion transitions, and deployed on Netlify.',
      keyFeatures: [
        '4 turnkey event packages (30–100 guests) with itemized lists, savings badges, and expandable add-on counters',
        '14 à la carte rental items across 6 categories (Tables, Chairs, Tents & Canopies, Linens & Drapery, Lighting, Sound & Catering) with SKU specs and photo carousels',
        'Persistent floating quote bar and sticky live estimate breakdown sidebar',
        '3-step Quote Builder with calendar date picker, 1–7 day rental duration selector, and 3 delivery/setup tiers',
        'Prefilled WhatsApp, email, and clipboard-copy quote handoff plus simulated demo reservation confirmation',
        'Filterable Event Styling Gallery with modal lightbox and Showroom & Warehouse Contact desk',
      ],
      challenges: [
        'Keeping combined package, add-on, and à la carte cart calculations accurate across variable 1–7 day rental durations and delivery/setup tiers entirely client-side.',
        'Presenting dense catalog specs, package breakdowns, and multi-step quote controls while preserving a warm editorial aesthetic across mobile and desktop viewports.',
      ],
      engineeringDecisions: [
        'Managed package bundles, optional add-ons, and individual SKU quantities in unified client-side quote state so totals update instantaneously in both the floating bar and checkout sidebar.',
        'Paired URL-driven category filtering with zero-backend WhatsApp, mailto, and clipboard quote handoffs so event rental teams can receive structured inquiries immediately.',
      ],
      outcome:
        'Deployed live on Netlify (`jkeventrental.netlify.app`) as a sample event furniture and equipment rental showcase and quote builder web application.',
      visualCaption:
        'Abstract editorial layout representing turnkey event packages, à la carte rental catalog, and multi-day quote calculation flow.',
    },
  },
  {
    slug: 'lakbay-motors',
    name: 'Lakbay Motors',
    shortTitle: 'Lakbay Motors',
    tagline:
      'Philippine car rental & chauffeur fleet showcase with interactive 3-step booking and instant rate estimator.',
    shortDescription:
      'Sample car rental and chauffeur fleet web application for Makati & NAIA featuring 6 automatic Philippine fleet models across 4 classes, a 3-step instant rate estimator with self-drive or chauffeur pricing, multi-day discounts, handover hubs, booking voucher generation, and WhatsApp/email dispatch.',
    category: 'Websites',
    categories: ['Websites', 'Web Applications', 'Personal Projects'],
    status: 'Live Sample Website',
    featured: false,
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Framer Motion',
      'Responsive Design',
      'Netlify',
    ],
    links: {
      live: 'https://jk-car-rental.netlify.app/',
    },
    visualAccent: 'slate',
    caseStudy: {
      overview:
        'Lakbay Motors ("Explore the Philippines on your own schedule.") is a sample Philippine car rental and chauffeur fleet web application for Makati & NAIA, Metro Manila—allowing travelers, families, and corporate teams to browse automatic vehicles and reserve with transparent PHP pricing.',
      context:
        'Travelers and local renters booking vehicles in Metro Manila or arriving at NAIA Terminals 1–4 often deal with opaque pricing, separate chauffeur quotes, and manual messaging just to estimate a multi-day trip. Presenting clear daily rates, automatic multi-day discounts, hub delivery fees, and optional add-ons upfront makes booking fast and trustworthy.',
      objectives: [
        'Showcase 6 automatic Philippine fleet models across 4 vehicle classes (Sedans, MPVs, SUVs, and Vans) with full specs, road-trip highlights, and rental requirements.',
        'Provide a 3-step Instant Rate Estimator supporting availability calendar selection, Self-Drive vs. With Chauffeur modes, 4 handover/delivery hubs, optional add-ons, and automatic 3–6 day (10%) and 7+ day (15%) multi-day discounts.',
        'Generate a shareable and printable booking voucher with unique reference codes and zero-backend WhatsApp, email, and clipboard dispatch handoff.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Built the multi-page car rental application spanning Home, Fleet & Daily Rates with URL-synced category filters, Vehicle Detail & Booking pages, Booking Confirmation voucher view, filterable Photo Gallery with modal lightbox, and Hubs & Contact.',
        'Engineered the sticky 3-step Instant Rate Estimator (Dates & Options, Renter Details, Review) featuring an interactive availability calendar, pickup/return time slots, Self-Drive vs. Chauffeur toggle (dynamically adding daily driver fees and waiving self-drive security deposits), 4 Metro Manila/NAIA handover hubs, and 4 optional add-ons.',
        'Implemented automatic multi-day base-rate discount calculations (10% off for 3–6 days, 15% off for 7+ days) with real-time itemized PHP breakdowns.',
        'Created a printable Booking Voucher confirmation screen with generated reference codes and prefilled WhatsApp, email, and clipboard-copy dispatch handoffs.',
      ],
      architecture:
        'Client-side React SPA bundled with Vite and React Router with route-level code splitting, styled with Tailwind CSS custom editorial tokens (Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono), enhanced with Framer Motion scroll reveals, and deployed on Netlify.',
      keyFeatures: [
        '6 automatic Philippine fleet models across 4 classes (Economy/Executive Sedans, 7–8 Seater MPVs, Premium SUV, and 12-Seater Grandia Van) with URL-synced filtering',
        '3-step Instant Rate Estimator with interactive availability calendar, pickup/return time selectors, and live itemized PHP pricing',
        'Self-Drive vs. With Chauffeur mode toggle with automatic security deposit waiver for chauffeur bookings',
        'Automatic multi-day discounts (10% for 3–6 days, 15% for 7+ days), 4 handover/delivery hubs (Makati CBD, BGC/Ortigas/Rockwell, NAIA Terminals 1–4, Alabang/Parañaque/QC), and 4 optional add-ons (Autosweep/Easytrip RFID Kit, ISOFIX seat, 5G Pocket Wi-Fi, Full Coverage Waiver)',
        'Printable Booking Confirmation voucher with unique reference code plus prefilled WhatsApp, email, and clipboard-copy dispatch handoff',
        'Filterable fleet & scenic Philippine photo gallery with full-resolution lightbox modal and custom fleet inquiry desk',
      ],
      challenges: [
        'Accurately computing multi-day discount tiers, flat vs. per-day add-ons, handover hub delivery fees, and dynamic chauffeur/deposit rules entirely client-side without pricing discrepancies.',
        'Combining an editorial hospitality aesthetic with dense fleet specifications, rental policies, and a multi-step booking estimator across mobile and desktop screens.',
      ],
      engineeringDecisions: [
        'Centralized booking pricing rules in deterministic client-side state so toggling between Self-Drive and Chauffeur, changing dates, or adding hub delivery and accessories updates totals and deposit status instantaneously.',
        'Paired URL-driven fleet category filtering with zero-backend voucher generation and prefilled WhatsApp/email dispatch links for immediate reservations desk handoff.',
      ],
      outcome:
        'Deployed live on Netlify (`jk-car-rental.netlify.app`) as a sample Philippine car rental and chauffeur fleet showcase and booking web application.',
      visualCaption:
        'Abstract editorial layout representing Philippine car rental fleet classes, self-drive and chauffeur rate estimation, and booking voucher flow.',
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3): ProjectItem[] {
  const current = getProjectBySlug(slug);
  if (!current) return projectsData.slice(0, limit);

  const bySlug = new Map(projectsData.map((p) => [p.slug, p]));
  const explicit = (current.caseStudy.relatedSlugs ?? [])
    .map((s) => bySlug.get(s))
    .filter((p): p is ProjectItem => p !== undefined && p.slug !== slug);

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const seen = new Set<string>([slug, ...explicit.map((p) => p.slug)]);
  const fallback = projectsData
    .filter((p) => !seen.has(p.slug))
    .sort((a, b) => {
      const aScore = (a.category === current.category ? 2 : 0) + (a.featured ? 1 : 0);
      const bScore = (b.category === current.category ? 2 : 0) + (b.featured ? 1 : 0);
      return bScore - aScore;
    });

  return [...explicit, ...fallback].slice(0, limit);
}
