import { Link } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Mail,
  MapPin,
  Linkedin,
  Github,
  FolderKanban,
  ArrowRight,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { experienceData } from '@/data/experience';
import { projectsData } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';

const RESUME_PROJECT_SLUGS = [
  'south-cotabato-one-health-information-system',
  'eulap-enterprise-erp',
  'paypulse',
  'json-kit',
];

export function ResumePage() {
  useDocumentMeta(
    'Resume | JKO Tech — John Kyle Lastimosa',
    'View and download the resume / CV of John Kyle O. Lastimosa, Software Engineer | Full-Stack & Backend Systems.'
  );

  const selectedProjects = RESUME_PROJECT_SLUGS.map((slug) =>
    projectsData.find((p) => p.slug === slug)
  ).filter((p): p is (typeof projectsData)[number] => Boolean(p));

  return (
    <PageTransition className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & PDF Download Actions */}
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-subtle)] pb-8">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Curriculum Vitae · {profileData.brand}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {profileData.fullName}
              </h1>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {profileData.professionalTitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {profileData.location}
                </span>
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {profileData.email}
                </a>
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  linkedin.com/in/{profileData.linkedinHandle}
                </a>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                  github.com/{profileData.githubHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={profileData.resumePdfUrl}
                download="john-kyle-lastimosa-resume.pdf"
                className={buttonClasses('primary', 'md')}
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
              <a
                href={profileData.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('secondary', 'md')}
              >
                <ExternalLink className="h-4 w-4" />
                Open PDF
              </a>
            </div>
          </div>
        </Reveal>

        {/* Summary */}
        <Reveal>
          <Card className="p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {profileData.positioning} Experienced across public-sector healthcare information
              systems (ASP.NET Core, ASP.NET MVC, SQL Server), multi-tenant enterprise ERP
              platforms (Java, Spring Boot, MySQL), and modern full-stack TypeScript and React web
              applications.
            </p>
          </Card>
        </Reveal>

        {/* Experience */}
        <Reveal>
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] inline-flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5" />
                Professional Experience
              </h2>
              <Link to="/experience" className="text-xs text-[var(--accent)] hover:underline">
                Full timeline
              </Link>
            </div>

            <div className="space-y-6 divide-y divide-[var(--border-subtle)]">
              {experienceData.map((exp, idx) => (
                <div key={exp.id} className={idx > 0 ? 'pt-6 space-y-3' : 'space-y-3'}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {exp.position}{' '}
                        <span className="font-normal text-[var(--text-muted)]">
                          ({exp.employmentType})
                        </span>
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {exp.organization} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--accent)] shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 pl-1">
                    {exp.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="subtle" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Selected Projects & Systems */}
        <Reveal>
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] inline-flex items-center gap-2">
                <FolderKanban className="h-3.5 w-3.5" />
                Selected Systems &amp; Projects
              </h2>
              <Link to="/projects" className="text-xs text-[var(--accent)] hover:underline">
                All projects
              </Link>
            </div>

            <div className="space-y-4 divide-y divide-[var(--border-subtle)]">
              {selectedProjects.map((project, idx) => (
                <div key={project.slug} className={idx > 0 ? 'pt-4 space-y-1.5' : 'space-y-1.5'}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                    >
                      {project.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Badge variant="subtle" className="self-start sm:self-auto text-[11px]">
                      {project.featuredPositioning || project.status}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Education */}
        <Reveal>
          <Card className="p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] inline-flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5" />
              Education
            </h2>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {profileData.education.degree}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {profileData.education.major} · {profileData.education.institution}
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--accent)] shrink-0">
                {profileData.education.period}
              </span>
            </div>
          </Card>
        </Reveal>

        {/* Technical Skills */}
        <Reveal>
          <Card className="p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              Technical Skills
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.id} className="space-y-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{group.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item.name} variant="subtle" className="text-[11px]">
                        {item.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </PageTransition>
  );
}
