import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, CheckCircle2, ExternalLink, Mail, Info } from 'lucide-react';
import { meetingTypes, getCalBookingUrl, CAL_BASE_URL } from '@/data/booking';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';

export function BookPage() {
  useDocumentMeta(
    'Book a Consultation | JKO Tech — John Kyle Lastimosa',
    'Schedule a career discussion, technical consultation, project discovery, or software development consultation with John Kyle Lastimosa.'
  );

  const calConfigured = Boolean(CAL_BASE_URL);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Scheduling · JKO Tech
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Book a Consultation
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Select the session type that best matches your goal—whether you&apos;re hiring, exploring a collaboration, or planning a software system.
          </p>
        </div>

        {!calConfigured && (
          <div className="flex items-start gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-xs sm:text-sm text-[var(--text-primary)]">
            <Info className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
            <p>
              Cal.com direct scheduling links activate automatically once{' '}
              <code className="rounded bg-[var(--nested)] px-1.5 py-0.5 font-mono text-xs">
                VITE_CAL_BASE_URL
              </code>{' '}
              is set in Netlify environment variables. Until then, each session button opens a pre-filled inquiry on the Contact page so no request is lost.
            </p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {meetingTypes.map((meeting) => {
            const calUrl = getCalBookingUrl(meeting.slug);
            return (
              <Card key={meeting.id} hoverable className="flex flex-col justify-between p-6 space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent">
                      <Clock className="h-3 w-3" />
                      {meeting.duration}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                      <Users className="h-3.5 w-3.5" />
                      {meeting.audience}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                      {meeting.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {meeting.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      What We&apos;ll Cover
                    </p>
                    <ul className="space-y-1.5">
                      {meeting.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  {calUrl ? (
                    <a
                      href={calUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses('primary', 'md', 'w-full')}
                    >
                      <Calendar className="h-4 w-4" />
                      Schedule via Cal.com
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Consultation Request: ${meeting.title} (${meeting.duration})`)}`}
                      className={buttonClasses('primary', 'md', 'w-full')}
                    >
                      <Mail className="h-4 w-4" />
                      Request {meeting.title}
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
