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
  slugs: string[];
}

export const PROJECT_SECTIONS: ProjectSectionGroup[] = [
  {
    id: 'enterprise-systems',
    eyebrow: 'Production & Enterprise',
    title: 'Enterprise Systems',
    description:
      'Mission-critical public-sector health informatics, multi-tenant ERP suites, and organizational platforms.',
    slugs: [
      'south-cotabato-one-health-information-system',
      'eulap-enterprise-erp',
      'paypulse',
    ],
  },
  {
    id: 'websites-showcases',
    eyebrow: 'Live Web Builds',
    title: 'Websites & Booking Showcases',
    description:
      'Interactive business websites and direct booking platforms spanning event equipment rentals, sports clubs, boutique hospitality, and streetwear commerce.',
    slugs: ['casa-gather-rentals', 'verde-court-club', 'balai-narra-resort', 'jk-collection'],
  },
  {
    id: 'developer-tools',
    eyebrow: 'Open Source & Utilities',
    title: 'Developer Tools & Web Apps',
    description:
      'Client-first engineering utilities and financial modeling web applications published open source.',
    slugs: ['json-kit', 'amortiflow'],
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: 'south-cotabato-one-health-information-system',
    name: 'South Cotabato One Health Information System',
    shortTitle: 'SCOHIS (One Health)',
    tagline: 'Enterprise provincial health information platform supporting clinical and supply workflows.',
    shortDescription:
      'Unified provincial health information system covering patient registration, ER triage, referral routing, central supply, and inventory operations with API-ready interoperability.',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    status: 'Production Deployment',
    featured: true,
    confidentialityNote:
      'Presented at an architectural and functional level to respect government healthcare confidentiality. No patient records, private endpoints, or internal credentials are disclosed.',
    technologies: ['C#', 'ASP.NET Core', 'ASP.NET MVC', 'SQL Server', 'REST APIs', 'Crystal Reports', 'JavaScript'],
    visualAccent: 'cyan',
    caseStudy: {
      overview:
        'An enterprise health information system built for the Provincial Capitol of South Cotabato to unify clinical intake, patient registry, inter-facility referrals, and central supply inventory workflows across participating health facilities.',
      context:
        'Public health facilities manage interconnected workflows spanning patient intake, emergency triage, inter-facility referrals, and supply distribution. Coordinating these processes consistently across units requires structured data models, reliable reporting, and standards-aligned interoperability.',
      objectives: [
        'Support core clinical intake, triage, patient registry, and facility referral workflows in a unified system.',
        'Provide structured central supply and inventory workflows with clear auditability across stock requests, adjustments, and transfers.',
        'Evolve system architecture toward API-ready interoperability aligned with national Universal Health Care (UHC) and UP Manila SILab health information exchange standards.',
      ],
      role: 'Computer Programmer (Job Order Employment, October 2024 – Present)',
      contributions: [
        'Contributed to backend and full-stack modules across Central Supply, Request Slip, Stock Adjustment, Inventory Transfer, and Inventory Reports.',
        'Worked on clinical and patient-routing workflows including ER Triage, Patient Registration, Patient Registry, Referral and patient routing, and facility/department transfer workflows.',
        'Designed and refined SQL Server tables, queries, stored procedures, and Crystal Reports outputs for operational visibility.',
        'Participated in UP Manila Standards and Interoperability Lab (SILab) orientations to align data structures and API contracts with national UHC frameworks.',
      ],
      architecture:
        'Modular .NET web and service architecture backed by Microsoft SQL Server, separating clinical, registry, referral, and supply domains with REST API integration boundaries for inter-facility communication and evolving health information exchange.',
      keyFeatures: [
        'Central Supply & Request Slip processing',
        'Stock Adjustment, Inventory Transfer & Inventory Reports',
        'ER Triage & Patient Registration',
        'Patient Registry & Inter-facility Referral Routing',
        'Facility & Department Transfer workflows',
        'API-ready interoperability aligned with UHC / SILab standards',
      ],
      challenges: [
        'Coordinating interconnected clinical and inventory workflows across multiple facility departments without disrupting daily operations.',
        'Maintaining strict relational data integrity across stock movements, adjustments, and patient routing records.',
        'Preparing legacy and active modules for standards-based health information exchange.',
      ],
      engineeringDecisions: [
        'Structured modules by operational domain (supply, intake, registry, referrals) so enhancements remain isolated and maintainable.',
        'Used normalized SQL Server schemas and explicit transaction boundaries for inventory adjustments and transfers.',
        'Aligned API integration contracts incrementally with national UHC interoperability guidance.',
      ],
      outcome:
        'Actively deployed in provincial health operations, supporting standardized registration, triage, referral routing, and central supply workflows while progressing toward broader API-ready health information exchange.',
      visualCaption:
        'Abstract module map representing clinical intake, patient registry, referral routing, and central supply domains.',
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
    featured: true,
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
    },
  },
  {
    slug: 'paypulse',
    name: 'PayPulse',
    shortTitle: 'PayPulse',
    tagline: 'Payroll and organization management platform built for structured administrative workflows.',
    shortDescription:
      'Web platform focused on payroll operations and organization management with clean data modeling and maintainable web architecture.',
    category: 'Enterprise Systems',
    categories: ['Enterprise Systems', 'Web Applications'],
    status: 'Case Study Pending Details',
    featured: false,
    confidentialityNote:
      'Private infrastructure, credentials, and sensitive security implementation details are intentionally excluded.',
    verificationNote:
      'Content placeholder: Additional verified details (confirmed production modules, stack specifics, and rollout status) are awaiting confirmation from John Kyle before publication.',
    technologies: ['Web Application', 'Backend APIs', 'Relational Database', 'Organization & Payroll Workflows'],
    visualAccent: 'slate',
    caseStudy: {
      overview:
        'PayPulse is a payroll and organization management platform designed to organize employee records, organizational structures, and payroll workflows in a structured web application.',
      context:
        'Managing payroll alongside organizational records requires high accuracy, clear role boundaries, and structured record-keeping to reduce manual errors.',
      objectives: [
        'Centralize organization and payroll management workflows in a cohesive web interface.',
        'Maintain clear relational models for organizational structure and payroll records.',
        '[Placeholder: Add confirmed product objectives once verified.]',
      ],
      role: 'Full-Stack Software Engineer',
      contributions: [
        'Designed and implemented core application workflows for payroll and organization management.',
        '[Placeholder: Add confirmed backend, frontend, and database contributions once verified.]',
      ],
      architecture:
        'Modern web application separating user interface views, backend business logic, and relational data persistence for payroll and organizational entities.',
      keyFeatures: [
        'Organization management workflows',
        'Payroll management structure',
        '[Placeholder: Add confirmed feature set once verified.]',
      ],
      challenges: [
        'Modeling payroll and organizational relationships cleanly while keeping workflows understandable for administrators.',
      ],
      engineeringDecisions: [
        'Prioritized strict data integrity and modular domain separation for payroll-related entities.',
        '[Placeholder: Add confirmed stack and architectural decisions once verified.]',
      ],
      outcome:
        '[Placeholder: Confirmed deployment status and verified outcome to be added upon review.]',
      visualCaption:
        'Abstract system diagram of organization structure and payroll workflow modules.',
    },
  },
  {
    slug: 'json-kit',
    name: 'JSON Kit',
    shortTitle: 'JSON Kit',
    tagline: 'Local-first, offline-ready browser studio for editing, validating, diffing, and transforming JSON.',
    shortDescription:
      'Zero-persistence developer toolkit featuring a multi-tab Monaco Editor, Ajv Draft 2020-12 schema validation, virtualized Tree/Table views, JSON diffing, format converters, and code generation.',
    category: 'Developer Tools',
    categories: ['Developer Tools', 'Web Applications', 'Personal Projects'],
    status: 'Open Source PWA',
    featured: true,
    technologies: [
      'TypeScript',
      'React',
      'Monaco Editor',
      'Zustand',
      'Tailwind CSS',
      'Ajv',
      'TanStack Virtual',
      'Vite PWA',
    ],
    links: {
      github: 'https://github.com/jKyle08/jk-json-studio',
    },
    visualAccent: 'cyan',
    caseStudy: {
      overview:
        'JSON Kit (jk-json-studio) is a local-first, offline-ready progressive web application engineered for developers working with JSON payloads—combining editing, validation, exploration, diffing, conversion, and code generation with zero backend persistence.',
      context:
        'Many online JSON utilities upload payloads to third-party servers, struggle with large documents, or scatter common tasks (formatting, schema validation, diffing, format conversion, and type generation) across separate tools.',
      objectives: [
        'Run 100% client-side with a strict zero-persistence architecture (no backend or external document storage).',
        'Support large JSON payloads smoothly through virtualized Tree and Table views.',
        'Consolidate editing, JSON Schema validation, diffing, format conversion, and code generation in one clean workspace.',
      ],
      role: 'Creator & Engineer',
      contributions: [
        'Built a multi-tab Monaco Editor workspace supporting strict JSON and JSONC modes, split view, formatting, minification, and recursive key sorting.',
        'Implemented virtualized Tree and Table explorers powered by TanStack Virtual with JSON Pointer and JSONPath search, filtering, and CSV export.',
        'Engineered Side-by-Side, Unified, and Tree JSON diff modes with array matching and path-ignore options.',
        'Integrated Ajv Draft 2020-12 JSON Schema validation, bidirectional YAML/CSV/XML converters with XXE/DOCTYPE protection, TypeScript/C#/Java code generators, and deterministic mock data generation.',
      ],
      architecture:
        'Client-only React 19 and TypeScript SPA packaged as an offline-ready Vite PWA, using Zustand for workspace state, Monaco Editor for code editing, TanStack Virtual for high-row-count rendering, and Vitest + Playwright for verification.',
      keyFeatures: [
        'Multi-tab Monaco Editor with JSON / JSONC, formatting, minification, and key sorting',
        'Virtualized Tree View and Table View with JSONPath / JSON Pointer search',
        'Side-by-Side, Unified, and Tree JSON Diff engine',
        'Ajv Draft 2020-12 JSON Schema Validator',
        'Bidirectional JSON ↔ YAML / CSV / XML converters',
        'Code Generator for TypeScript, C#, and Java + schema-driven mock data generator',
        'Offline-ready PWA with zero backend data storage',
      ],
      challenges: [
        'Keeping Tree and Table inspection responsive on large, deeply nested JSON documents.',
        'Supporting non-destructive editing and safe parsing when converting XML or malformed payloads.',
      ],
      engineeringDecisions: [
        'Adopted TanStack Virtual for lazy tree/table rendering instead of naive DOM expansion.',
        'Enforced strict local-first execution with no backend persistence so sensitive payloads never leave the browser.',
        'Added XXE/DOCTYPE safeguards in XML conversion and automated test coverage with Vitest and Playwright.',
      ],
      outcome:
        'Published as an open-source, offline-ready developer toolkit on GitHub (`jKyle08/jk-json-studio`).',
      visualCaption:
        'Abstract representation of JSON Kit workspace: Monaco editor, virtualized tree explorer, diff engine, and schema validator.',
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
