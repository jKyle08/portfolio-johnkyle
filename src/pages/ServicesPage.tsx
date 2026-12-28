import { Link } from 'react-router-dom';
import {
  Code2,
  Server,
  Building2,
  Globe,
  Database,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import {
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

const iconMap = {
  code: Code2,
  server: Server,
  building: Building2,
  globe: Globe,
  database: Database,
  wrench: Wrench,
};

export function ServicesPage() {
  useDocumentMeta(
    'Services | JKO Tech — John Kyle Lastimosa',
    'Software engineering services offered by JKO Tech: custom software, backend and API development, enterprise applications, web applications, database design, and system maintenance.'
  );

  return (
    <PageTransition className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Services · JKO Tech
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Software Engineering Services
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Focused full-stack, backend, database, and enterprise software engineering grounded in
            production experience—delivering maintainable systems aligned with real operational
            requirements.
          </p>
        </Reveal>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <StaggerItem key={service.id}>
                <Card
                  hoverable
                  className="h-full flex flex-col justify-between p-6 space-y-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                            {service.title}
                          </h2>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">{service.summary}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.description}
                    </p>

                    <div className="space-y-2">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Typical Deliverables
                      </h3>
                      <ul className="space-y-1.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech) => (
                        <Badge key={tech} variant="subtle" className="text-[11px]">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${service.title}`)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                      >
                        Discuss a Project
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to="/book"
                        className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        Or schedule a call
                      </Link>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Professional Consultation CTA */}
        <Reveal>
          <Card className="p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between shadow-[var(--shadow-card)]">
            <div className="space-y-1.5 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                Consultation &amp; Scoping
              </p>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Need help scoping a system or technical engagement?
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Schedule a structured technical consultation or project discovery session to walk
                through your requirements, stack constraints, and practical next steps.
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
      </div>
    </PageTransition>
  );
}
