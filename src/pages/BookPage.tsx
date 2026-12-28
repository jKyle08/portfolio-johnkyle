import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, CheckCircle2, ExternalLink, Mail, Info } from 'lucide-react';
import { meetingTypes, getCalBookingUrl, CAL_BASE_URL } from '@/data/booking';
import { profileData } from '@/data/profile';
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

export function BookPage() {
  useDocumentMeta(
    'Book a Consultation | JKO Tech — John Kyle Lastimosa',
    'Schedule a career discussion, technical consultation, project discovery, or software development consultation with John Kyle Lastimosa.'
  );

  const calConfigured = Boolean(CAL_BASE_URL);

  return (
    <PageTransition className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Scheduling · {profileData.brand}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Book a Consultation
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Select the session type that best matches your goal—whether you&apos;re hiring,
            reviewing a system architecture, or scoping a software project. Sessions are coordinated
            in {profileData.timezone}.
          </p>
        </Reveal>

        {!calConfigured && (
          <Reveal>
            <div className="flex items-start gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-xs sm:text-sm text-[var(--text-primary)]">
              <Info className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Direct calendar booking is currently coordinated by inquiry. Select any consultation
                type below to open a pre-filled scheduling request on the Contact page, and John
                Kyle will reply with available time slots ({profileData.timezone}).
              </p>
            </div>
          </Reveal>
        )}

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {meetingTypes.map((meeting) => {
            const calUrl = getCalBookingUrl(meeting.slug);
            return (
              <StaggerItem key={meeting.id}>
                <Card
                  hoverable
                  className="h-full flex flex-col justify-between p-6 space-y-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                >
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
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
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
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </PageTransition>
  );
}
