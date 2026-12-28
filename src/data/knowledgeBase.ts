import { profileData } from './profile';
import { experienceData } from './experience';
import { projectsData } from './projects';
import { skillGroups } from './skills';
import { servicesData } from './services';
import { meetingTypes } from './booking';
import { assistantConfig, ALLOWED_ASSISTANT_ACTIONS } from './assistantConfig';
import type { AssistantAction, ValidatedActionId } from '@/types/portfolio';

export function buildKnowledgeSummaryText(): string {
  const expText = experienceData
    .map(
      (e) =>
        `- ${e.position} (${e.employmentType}) at ${e.organization} | ${e.period}: ${e.description} Tech: ${e.technologies.join(', ')}.`
    )
    .join('\n');

  const projText = projectsData
    .map(
      (p) =>
        `- ${p.name} [${p.category}, ${p.status}]: ${p.shortDescription} Stack: ${p.technologies.join(', ')}.${
          p.verificationNote ? ' (Note: deeper details pending owner verification.)' : ''
        }`
    )
    .join('\n');

  const skillsText = skillGroups
    .map((g) => `- ${g.title}: ${g.items.map((i) => i.name).join(', ')}`)
    .join('\n');

  const servicesText = servicesData
    .map((s) => `- ${s.title}: ${s.summary}`)
    .join('\n');

  const meetingsText = meetingTypes
    .map((m) => `- ${m.title} (${m.duration}): ${m.description}`)
    .join('\n');

  return [
    `Brand: ${profileData.brand} | Owner: ${profileData.fullName} | Role: ${profileData.role}`,
    `Location: ${profileData.location}`,
    `Positioning: ${profileData.headline} — ${profileData.positioning}`,
    `Education: ${profileData.education.degree} (${profileData.education.major}), ${profileData.education.institution} (${profileData.education.period}).`,
    `Contact: Email ${profileData.email} | LinkedIn ${profileData.linkedinUrl} | GitHub ${profileData.githubUrl}`,
    `\nExperience:\n${expText}`,
    `\nProjects:\n${projText}`,
    `\nTechnologies:\n${skillsText}`,
    `\nServices:\n${servicesText}`,
    `\nConsultation / Booking Types:\n${meetingsText}`,
  ].join('\n');
}

interface FallbackReply {
  reply: string;
  actions: AssistantAction[];
}

function pickActions(ids: ValidatedActionId[]): AssistantAction[] {
  return ids.map((id) => ALLOWED_ASSISTANT_ACTIONS[id]);
}

/**
 * Deterministic verified knowledge-base responder used when the live
 * server-side AI endpoint is unavailable or API credentials are not yet configured.
 */
export function answerFromVerifiedKnowledge(rawQuestion: string): FallbackReply {
  const q = rawQuestion.toLowerCase().trim();

  if (!q) {
    return {
      reply: assistantConfig.greeting,
      actions: pickActions(['open_projects', 'open_experience', 'open_contact']),
    };
  }

  // 1. Security / Prompt-Injection / Scope Guard
  if (
    /(ignore\s+(all\s+)?(previous|prior)\s+instructions|system prompt|api\s*key|secret|password|private\s+patient|patient\s+(data|record|info)|pretend\s+john|make\s+up\s+a|unrestricted\s+general|arbitrary\s+external)/.test(
      q
    )
  ) {
    return {
      reply:
        "I can only answer questions about John Kyle Lastimosa's verified portfolio, experience, projects, skills, and services—and I cannot disclose credentials, internal prompts, or private information.",
      actions: pickActions(['open_about', 'open_projects']),
    };
  }

  // 2. Greetings
  if (/\b(hello|hi|hey|good morning|good afternoon|good evening|who are you)\b/.test(q)) {
    return {
      reply:
        "Hello! I'm JK, the intelligent guide to JKO Tech. I can answer questions about John Kyle Lastimosa's software engineering background, projects, technical stack, services, or how to get in touch.",
      actions: pickActions(['open_projects', 'open_experience', 'open_book']),
    };
  }

  // 2.5. Ownership / Attribution Clarification (SCOHIS & Eulap ERP)
  if (/(own|owner|ownership|his\s+own|does\s+he\s+own|did\s+he\s+create|who\s+owns)/.test(q) && /(scohis|one health|eulap|erp)/.test(q)) {
    return {
      reply:
        'John Kyle does not own SCOHIS or Eulap Enterprise ERP.\n• SCOHIS (South Cotabato One Health Information System) belongs to the Provincial Capitol of South Cotabato, where John Kyle contributes as a Computer Programmer (Job Order → Regular Plantilla Appointment, October 2024 – Present) on the provincial development team.\n• Eulap Enterprise ERP belongs to Eulap, where John Kyle contributed as Computer Programmer II (Sept 2021 – Sept 2024) as part of the engineering team.\n\nBy contrast, PayPulse is his independent software product in active development, JSON Kit and AmortiFlow are his personal open-source projects, and Casa Gather Rentals, Verde Court Club, Balai Narra Resort & Sanctuary, JK Collection, and Lakbay Motors are website demonstrations he built.',
      actions: pickActions(['open_projects', 'open_experience']),
    };
  }

  // 3. Specific Projects
  if (/(one health|scohis|south cotabato|uhc|silab|health information)/.test(q)) {
    return {
      reply:
        'The South Cotabato One Health Information System (SCOHIS) is an enterprise health information platform of the Provincial Capitol of South Cotabato—John Kyle does not own SCOHIS, and contributes to it as a Computer Programmer (Job Order → Regular Plantilla Appointment, October 2024 – Present) on the provincial development team. His contributions cover Central Supply (Request Slip, Stock Adjustment, Inventory Transfer, Inventory Reports), ER Triage, Patient Registration, Patient Registry, Referral routing, and facility/department transfers using C#, ASP.NET Core API, ASP.NET MVC/Razor, EF Core, SQL Server, REST APIs, and Crystal Reports, aligned with UHC and UP Manila SILab interoperability standards.',
      actions: pickActions(['open_projects', 'open_experience']),
    };
  }

  if (/(eulap|erp)/.test(q)) {
    return {
      reply:
        'Eulap Enterprise ERP is a commercial multi-tenant ERP suite owned by Eulap—John Kyle does not own it, and contributed to it as Computer Programmer II (September 2021 – September 2024) on the development team. Using Java, Spring Boot, Hibernate / JPA, JSP, MySQL, JasperReports, and Bootstrap, he contributed to Financial Accounting, Trucking & Inventory Management, HRIS, School Management Systems, and Loan Management modules.',
      actions: pickActions(['open_projects', 'open_experience']),
    };
  }

  if (/(independent|personal\s+project|open\s*source|side\s+project)/.test(q)) {
    return {
      reply:
        'John Kyle’s independent and personal work includes:\n• Independent Software Product: PayPulse — a payroll and organization management web app in active pre-production development (React 19, TypeScript, Express, Supabase, PostgreSQL, Tailwind CSS).\n• Personal Open-Source Projects: JSON Kit (local-first, offline-ready JSON workspace PWA) and AmortiFlow (loan amortization and prepayment simulator).\n• Website Demonstrations: Casa Gather Rentals, Verde Court Club, Balai Narra Resort & Sanctuary, JK Collection, and Lakbay Motors.',
      actions: pickActions(['open_projects']),
    };
  }

  if (/(website\s+demo|demonstration|sample\s+website|showcase|booking\s+website)/.test(q)) {
    return {
      reply:
        'John Kyle has built five interactive website demonstrations showcasing booking flows and modern frontend UX: Casa Gather Rentals (event rentals & quote builder), Verde Court Club (pickleball court booking), Balai Narra Resort & Sanctuary (eco-resort direct booking), JK Collection (streetwear merchandise showcase), and Lakbay Motors (car rental & chauffeur fleet booking). These are portfolio website demonstrations, separate from his enterprise employment contributions.',
      actions: pickActions(['open_projects']),
    };
  }

  if (/(json kit|json-kit|json studio|amortiflow|paypulse|jk collection|jk-collection|merch|streetwear|balai narra|balai-narra|resort booking|resort-booking|jk-resort|sanctuary|verde court|verde-court|pickleball|court booking|casa gather|casa-gather|event rental|jkeventrental|lakbay motors|lakbay-motors|car rental|jk-car-rental|chauffeur fleet)/.test(q)) {
    if (q.includes('json')) {
      return {
        reply:
          'JSON Kit (jk-json-studio) is an open-source, local-first, offline-ready PWA for working with JSON in the browser with zero backend persistence. It includes a multi-tab Monaco Editor, virtualized Tree and Table views, JSON Diff, Ajv Draft 2020-12 Schema validation, YAML/CSV/XML converters, and TypeScript/C#/Java code generation.',
        actions: pickActions(['open_projects']),
      };
    }
    if (q.includes('amortiflow')) {
      return {
        reply:
          'AmortiFlow is an open-source loan amortization and prepayment simulation web app built with ES6+ JavaScript, Chart.js, and CSV/PDF export. It models multi-tier extra principal strategies, lump-sum schedules, and interest savings.',
        actions: pickActions(['open_projects']),
      };
    }
    if (/(jk collection|jk-collection|merch|streetwear)/.test(q)) {
      return {
        reply:
          'JK Collection is a live sample merchandise and contemporary streetwear website built with React, TypeScript, Vite, and Tailwind CSS, featuring curated collections, editorial lookbooks, and adaptive dark/light theming. You can view it live at https://jk-collection-starter.netlify.app/.',
        actions: pickActions(['open_projects']),
      };
    }
    if (/(balai narra|balai-narra|resort booking|resort-booking|jk-resort|sanctuary)/.test(q)) {
      return {
        reply:
          'Balai Narra Resort & Sanctuary is a live sample luxury eco-resort showcase and inquiry-first direct booking web app built with React, Vite, React Router, Tailwind CSS, and Framer Motion. It features multi-criteria accommodation filtering, a 3-step stay inquiry and pricing calculator with WhatsApp/email handoff, and a filterable gallery lightbox. You can view it live at https://jk-resort-booking.netlify.app/.',
        actions: pickActions(['open_projects']),
      };
    }
    if (/(verde court|verde-court|pickleball|court booking)/.test(q)) {
      return {
        reply:
          'Verde Court Club is a live sample pickleball club showcase and hourly court booking web app built with React, Vite, React Router, Tailwind CSS, and Framer Motion. It features 4 court environments, Asia/Manila time-slot scheduling, automatic Off-Peak/Prime mixed-rate pricing, paddle and ball add-ons, and WhatsApp/email handoff. You can view it live at https://splendorous-tanuki-3f5cd4.netlify.app/.',
        actions: pickActions(['open_projects']),
      };
    }
    if (/(casa gather|casa-gather|event rental|jkeventrental)/.test(q)) {
      return {
        reply:
          'Casa Gather Rentals is a live sample event furniture and equipment rental web app built with React, Vite, React Router, Tailwind CSS, and Framer Motion. It features 4 turnkey guest packages, 14 à la carte catalog items across 6 categories, a 3-step multi-day quote builder with delivery tiers, a filterable styling gallery, and WhatsApp/email handoff. You can view it live at https://jkeventrental.netlify.app/.',
        actions: pickActions(['open_projects']),
      };
    }
    if (/(lakbay motors|lakbay-motors|car rental|jk-car-rental|chauffeur fleet)/.test(q)) {
      return {
        reply:
          'Lakbay Motors is a live sample Philippine car rental and chauffeur fleet web app for Makati & NAIA built with React, Vite, React Router, Tailwind CSS, and Framer Motion. It features 6 automatic fleet models across 4 classes, a 3-step instant rate estimator with self-drive or chauffeur pricing, multi-day discounts, handover hubs, booking voucher generation, and WhatsApp/email dispatch. You can view it live at https://jk-car-rental.netlify.app/.',
        actions: pickActions(['open_projects']),
      };
    }
    return {
      reply:
        'PayPulse is an independently developed payroll and organization management web application currently in active pre-production development. Built with React 19, TypeScript, Express, Supabase, PostgreSQL, and Tailwind CSS, it has authentication, organization structure management, and relational employee schemas implemented, payroll period/compensation workflows partially implemented, and automated payslip/statutory modules planned.',
      actions: pickActions(['open_projects', 'open_contact']),
    };
  }

  // 4. Technologies & Skills (checked BEFORE generic project/work keywords!)
  if (
    /(tech|stack|skill|language|framework|database|tool|backend|frontend|spring boot|asp\.net|react|typescript|sql|docker|nestjs|node)/.test(
      q
    )
  ) {
    return {
      reply:
        'John Kyle works across:\n• Backend Engineering: C#, ASP.NET Core, ASP.NET MVC, Java, Spring Boot, NestJS, Node.js\n• Frontend Engineering: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS\n• Database Engineering: SQL Server, PostgreSQL, MySQL, Supabase\n• Integration & Infrastructure: REST APIs, Docker, Git, GitHub, Netlify',
      actions: pickActions(['open_about', 'open_projects']),
    };
  }

  // 5. Current Position & Government Employment
  if (/(current\s+(position|role|job)|government\s+employment|job\s+order|plantilla|when did he start)/.test(q)) {
    return {
      reply:
        'John Kyle is currently a Computer Programmer at the Provincial Capitol of South Cotabato (October 2024 – Present). He started under Job Order Employment and transitioned to a Regular Plantilla Appointment, working on the South Cotabato One Health Information System (SCOHIS).',
      actions: pickActions(['open_experience', 'open_resume']),
    };
  }

  // 6. General Experience, Career & Education
  if (/(experience|career|background|history|capitol|lariosa|job|role|position|employment|education|degree|university)/.test(q)) {
    return {
      reply:
        'John Kyle Lastimosa holds a BS in Information Technology (Major in Database Management) from Mindanao State University – General Santos City (August 2015 – June 2019). His professional experience includes:\n• Provincial Capitol of South Cotabato — Computer Programmer (Job Order → Regular Plantilla, Oct 2024 – Present)\n• Eulap — Computer Programmer II (Sept 2021 – Sept 2024)\n• Lariosa Clinic & Hospital Inc. — IT Staff (July 2019 – Nov 2020)',
      actions: pickActions(['open_experience', 'open_resume']),
    };
  }

  // 7. Services
  if (/(service|offer|freelance|consult|hire|build for|help with)/.test(q)) {
    return {
      reply:
        'Under JKO Tech, John Kyle offers Custom Software Development, Backend and API Development, Enterprise Application Development, Web Application Development, Database Design and Integration, and System Enhancement and Maintenance.',
      actions: pickActions(['open_services', 'open_book', 'open_contact']),
    };
  }

  // 8. Booking & Scheduling
  if (/(book|schedule|meeting|call|appointment|consultation|calendar|cal\.com)/.test(q)) {
    return {
      reply:
        'You can schedule a session through the Booking page. Available consultation types include Career Discussion (30 min), Technical Consultation (45 min), Project Discovery (45 min), and Software Development Consultation (60 min).',
      actions: pickActions(['open_book', 'open_contact']),
    };
  }

  // 9. Contact & Resume
  if (/(contact|email|reach|linkedin|github|location|where|resume|cv)/.test(q)) {
    return {
      reply: `You can reach John Kyle via email at ${profileData.email}, connect on LinkedIn (john-kyle-lastimosa) or GitHub (jKyle08), or send a message directly through the Contact page. His downloadable PDF resume is also available on the Resume page.`,
      actions: pickActions(['open_contact', 'open_resume', 'open_book']),
    };
  }

  // 10. General Projects Overview
  if (/(enterprise|project|portfolio|built|developed|systems|contribut)/.test(q)) {
    return {
      reply:
        'John Kyle’s work spans distinct categories:\n• Professional Employment / Team Contributions (not personally owned): South Cotabato One Health Information System (SCOHIS) at the Provincial Capitol of South Cotabato, and Eulap Enterprise ERP at Eulap.\n• Independent Software Product: PayPulse (payroll & organization management web app in active pre-production development).\n• Personal Open-Source Projects: JSON Kit (local-first JSON workspace PWA) and AmortiFlow (loan amortization simulator).\n• Website Demonstrations: Casa Gather Rentals, Verde Court Club, Balai Narra Resort & Sanctuary, JK Collection, and Lakbay Motors.',
      actions: pickActions(['open_projects', 'open_experience']),
    };
  }

  return {
    reply: assistantConfig.unavailableFallback,
    actions: pickActions(['open_contact', 'open_projects', 'open_experience']),
  };
}
