import { Link } from 'react-router-dom';
import { Download, ExternalLink, GraduationCap, Briefcase, Mail, MapPin } from 'lucide-react';
import { profileData } from '@/data/profile';
import { experienceData } from '@/data/experience';
import { skillGroups } from '@/data/skills';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';

export function ResumePage() {
  useDocumentMeta(
    'Resume | JKO Tech — John Kyle Lastimosa',
    'View and download the resume / CV of John Kyle O. Lastimosa, Software Engineer.'
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & PDF Download Actions */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-subtle)] pb-8">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Curriculum Vitae
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              {profileData.fullName}
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              {profileData.role} · {profileData.brand}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profileData.location}
              </span>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profileData.email}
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

        {/* Summary */}
        <Card className="p-6 space-y-2">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            Summary
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {profileData.heroIntro}
          </p>
        </Card>

        {/* Experience */}
        <Card className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] inline-flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5" />
              Experience
            </h2>
            <Link to="/experience" className="text-xs text-[var(--accent)] hover:underline">
              Full details
            </Link>
          </div>

          <div className="space-y-6 divide-y divide-[var(--border-subtle)]">
            {experienceData.map((exp, idx) => (
              <div key={exp.id} className={idx > 0 ? 'pt-6 space-y-2' : 'space-y-2'}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {exp.position}{' '}
                      <span className="font-normal text-[var(--text-muted)]">
                        ({exp.employmentType})
                      </span>
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">{exp.organization}</p>
                  </div>
                  <span className="font-mono text-xs text-[var(--accent)]">{exp.period}</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{exp.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Education */}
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
            <span className="font-mono text-xs text-[var(--accent)]">
              {profileData.education.period}
            </span>
          </div>
        </Card>

        {/* Skills */}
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
                    <Badge key={item.name} variant="default" className="text-[11px]">
                      {item.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
