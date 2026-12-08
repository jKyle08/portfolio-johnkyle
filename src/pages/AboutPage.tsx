import { Link } from 'react-router-dom';
import { GraduationCap, CheckCircle2, ArrowRight, MapPin, FileText } from 'lucide-react';
import { profileData } from '@/data/profile';
import { skillGroups } from '@/data/skills';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';

export function AboutPage() {
  useDocumentMeta(
    'About | JKO Tech — John Kyle Lastimosa',
    'Learn about John Kyle Lastimosa, his software engineering philosophy, working approach, and technical stack.'
  );

  return (
    <div className="py-14 sm:py-20 space-y-20">
      {/* Professional Introduction */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              About · {profileData.brand}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Building dependable software systems with clarity and engineering discipline.
            </h1>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              I&apos;m {profileData.fullName}, a software engineer based in {profileData.location}. My work centers on designing, developing, and maintaining backend-oriented and full-stack software applications—particularly enterprise systems, APIs, and database-driven platforms used in day-to-day operations.
            </p>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Over the course of my work across healthcare information systems, multi-tenant ERP platforms, and web developer tools, I have focused on maintainable software architecture, clean relational data models, practical system integration, and continuous improvement through modern engineering practices.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/experience" className={buttonClasses('primary', 'md')}>
                View Experience <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/resume" className={buttonClasses('secondary', 'md')}>
                <FileText className="h-4 w-4" />
                View Resume
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.fullName}
                  className="h-16 w-16 rounded-xl object-cover border border-[var(--border-strong)]"
                />
                <div>
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {profileData.fullName}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">{profileData.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3 text-[var(--accent)]" />
                    South Cotabato, Philippines
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 space-y-2 text-xs">
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      {profileData.education.degree}
                    </p>
                    <p className="text-[var(--text-secondary)]">{profileData.education.major}</p>
                    <p className="text-[var(--text-muted)]">
                      {profileData.education.institution} ({profileData.education.period})
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8 border-t border-[var(--border-subtle)] pt-16">
        <SectionHeading
          eyebrow="Principles"
          title="Engineering Philosophy"
          description="How I think about architecture, data integrity, and long-term maintainability."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profileData.engineeringPhilosophy.map((item, idx) => (
            <Card key={item.title} className="p-5 space-y-2.5">
              <span className="font-mono text-xs text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Personal Working Approach */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8 border-t border-[var(--border-subtle)] pt-16">
        <SectionHeading
          eyebrow="Collaboration"
          title="Working Approach"
          description="Practical habits I apply when building software with teams and organizational stakeholders."
        />

        <Card className="p-6 sm:p-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {profileData.workingApproach.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Technology Stack */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8 border-t border-[var(--border-subtle)] pt-16">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Grouped Technologies"
          description="Core languages, frameworks, databases, and infrastructure tools used across production systems."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <Card key={group.id} className="p-6 space-y-4">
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
          ))}
        </div>
      </section>
    </div>
  );
}
