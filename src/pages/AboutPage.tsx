import { Link } from 'react-router-dom';
import {
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  MapPin,
  FileText,
  Server,
  Database,
  Building2,
  Code2,
  Calendar,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { skillGroups } from '@/data/skills';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import {
  PageTransition,
  Reveal,
  SectionTransition,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const FOCUS_AREAS = [
  {
    icon: Building2,
    title: 'Enterprise Application Development',
    description:
      'Hands-on engineering experience contributing to multi-module enterprise platforms—including the South Cotabato One Health Information System (SCOHIS) at the Provincial Capitol of South Cotabato and the multi-tenant Eulap Enterprise ERP suite across accounting, logistics, inventory, HRIS, school, and loan workflows.',
  },
  {
    icon: Code2,
    title: 'Backend & Full-Stack Specialization',
    description:
      'Primary focus on server-side architecture and full-stack delivery using C#, ASP.NET Core, ASP.NET MVC, Java, Spring Boot, NestJS, Node.js, React, and TypeScript—maintaining clear boundaries between domain logic, persistence, and user interfaces.',
  },
  {
    icon: Database,
    title: 'Database & API Development',
    description:
      'Relational schema design, query optimization, indexing, stored procedures, and operational reporting across SQL Server, PostgreSQL, MySQL, and Supabase—paired with structured REST APIs and standards-aligned health information interoperability.',
  },
  {
    icon: Server,
    title: 'Maintainable Production Systems',
    description:
      'Emphasis on transactional integrity, auditability, clean Git workflows, and incremental modernization so operational teams can depend on software daily and engineers can extend modules without regressions.',
  },
];

export function AboutPage() {
  useDocumentMeta(
    'About | JKO Tech — John Kyle Lastimosa',
    'Professional biography of John Kyle O. Lastimosa: software engineering background, enterprise application experience, backend and full-stack specialization, database and API development, engineering philosophy, and education.'
  );

  return (
    <PageTransition className="py-14 sm:py-20 space-y-20">
      {/* 1. Professional Biography & Profile Card */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              About · {profileData.brand}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Practical software engineering grounded in enterprise reliability.
            </h1>
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                I&apos;m {profileData.fullName}, a software engineer based in {profileData.location}.
                My work focuses on designing, building, and maintaining backend-oriented and
                full-stack applications—primarily enterprise systems, REST APIs, and relational
                database platforms that support day-to-day operational workflows.
              </p>
              <p>
                My career started in hospital IT operations at Lariosa Clinic &amp; Hospital Inc.
                (2019–2020), where supporting clinical infrastructure, billing coordination, and
                PhilHealth claims gave me direct exposure to how operational teams rely on software.
                From 2021 to 2024, I worked as a Computer Programmer II at Eulap, contributing to
                multi-tenant Java and Spring Boot ERP modules spanning financial accounting,
                trucking and inventory, HRIS, school management, and loan management.
              </p>
              <p>
                Since October 2024, I have served as a Computer Programmer (starting under Job
                Order Employment before transitioning to a Regular Plantilla Appointment) at the
                Provincial Capitol of South Cotabato, contributing full-stack and backend
                engineering to the South Cotabato One Health Information System (SCOHIS) using C#,
                ASP.NET Core, ASP.NET MVC, EF Core, SQL Server, and Crystal Reports. Outside
                employment, I build independent software products like PayPulse, maintain
                open-source tools such as JSON Kit and AmortiFlow, and develop modern TypeScript
                and React web applications under {profileData.brand}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/experience" className={buttonClasses('primary', 'md')}>
                View Experience <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/resume" className={buttonClasses('secondary', 'md')}>
                <FileText className="h-4 w-4" />
                View Resume
              </Link>
              <Link to="/projects" className={buttonClasses('outline', 'md')}>
                Explore Projects
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 space-y-4">
            <Card className="p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.fullName}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-xl object-cover object-top border border-[var(--border-strong)] shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {profileData.fullName}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {profileData.professionalTitle}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3 text-[var(--accent)] shrink-0" />
                    South Cotabato, Philippines
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 space-y-3 text-xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  Education
                </p>
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-medium text-[var(--text-primary)]">
                      {profileData.education.degree}
                    </p>
                    <p className="text-[var(--text-secondary)]">{profileData.education.major}</p>
                    <p className="text-[var(--text-muted)]">{profileData.education.institution}</p>
                    <p className="font-mono text-[11px] text-[var(--accent)] pt-0.5">
                      {profileData.education.period}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.selectedTechHighlights.map((tech) => (
                    <Badge key={tech} variant="subtle" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* 2. Engineering Specialization & Background Breakdown */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <SectionHeading
            eyebrow="Specialization"
            title="Engineering Background & Focus"
            description="Core domains where my professional experience, database training, and full-stack delivery intersect."
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          {FOCUS_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <StaggerItem key={area.title}>
                <Card
                  hoverable
                  className="h-full p-6 space-y-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {area.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 3. Engineering Philosophy */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <SectionHeading
            eyebrow="Principles"
            title="Engineering Philosophy"
            description="How I approach architecture, data integrity, and long-term maintainability."
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profileData.engineeringPhilosophy.map((item, idx) => (
            <StaggerItem key={item.title}>
              <Card
                hoverable
                className="h-full p-5 space-y-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
              >
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 4. Working Approach */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <SectionHeading
            eyebrow="Collaboration"
            title="Working Approach"
            description="Practical habits I apply when building software with engineering teams and organizational stakeholders."
          />
        </Reveal>

        <Reveal>
          <Card className="p-6 sm:p-8">
            <ul className="grid gap-5 sm:grid-cols-2">
              {profileData.workingApproach.map((point) => (
                <li
                  key={point.title}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[var(--text-primary)]">{point.title}</p>
                    <p>{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        </div>
      </SectionTransition>

      {/* 5. Technology Stack */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Stack"
            title="Grouped Technologies"
            description="Core languages, frameworks, databases, and infrastructure tools used across production systems."
          />
        </Reveal>

        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <StaggerItem key={group.id}>
              <Card className="h-full p-6 space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{group.description}</p>
                </div>
                <div className="space-y-2">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3.5 py-2"
                    >
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      {skill.context && (
                        <Badge variant="subtle" className="text-[11px] hidden sm:inline-flex">
                          {skill.context}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 6. Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Card className="p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                Next Steps
              </p>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Interested in collaborating or discussing a role?
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Review available engineering services, schedule a consultation, or send a direct inquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/book" className={buttonClasses('primary', 'md')}>
                <Calendar className="h-4 w-4" />
                Book a Consultation
              </Link>
              <Link to="/contact" className={buttonClasses('secondary', 'md')}>
                Contact Directly
              </Link>
            </div>
          </Card>
        </Reveal>
      </section>
    </PageTransition>
  );
}
