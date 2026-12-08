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
    'Software engineering services offered by JKO Tech: custom software, backend APIs, enterprise applications, web apps, database design, and system maintenance.'
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Services · JKO Tech
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Software Engineering Services
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Practical engineering support across backend systems, enterprise applications, databases, and modern web interfaces.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {servicesData.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.id} hoverable className="flex flex-col justify-between p-6 space-y-5">
                <div className="space-y-4">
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
                      <Badge key={tech} variant="default" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${service.title}`)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                    >
                      Discuss a Project
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/book"
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      Or schedule a call
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Card className="p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Not sure which engagement fits your system?
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Book a discovery session or send a brief overview of your goals and constraints.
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
      </div>
    </div>
  );
}
