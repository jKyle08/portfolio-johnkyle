import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Globe,
  Clock,
  Copy,
  Check,
  Send,
  Calendar,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useUIState } from '@/hooks/useUIState';
import { contactFormSchema, submitContactForm } from '@/services/contactService';
import { Card } from '@/components/ui/Card';
import { Button, buttonClasses } from '@/components/ui/Button';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

export function ContactPage() {
  useDocumentMeta(
    'Contact | JKO Tech — John Kyle Lastimosa',
    'Get in touch with John Kyle Lastimosa for software engineering opportunities, project inquiries, or technical consultations.'
  );

  const [searchParams] = useSearchParams();
  const querySubject = searchParams.get('subject') || '';
  const { pushToast } = useUIState();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(querySubject);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (querySubject) {
      setSubject(querySubject);
    }
  }, [querySubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      pushToast({
        title: 'Email copied',
        description: profileData.email,
        variant: 'success',
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast({
        title: 'Could not copy email',
        description: 'Please copy it manually from the contact card.',
        variant: 'error',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const validation = contactFormSchema.safeParse({
      name,
      email,
      subject,
      message,
      botField,
    });

    if (!validation.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const result = await submitContactForm(validation.data);
    setSubmitting(false);

    if (result.ok) {
      setFeedback({ type: 'success', text: result.message });
      pushToast({ title: 'Message sent', description: 'Thanks for reaching out.', variant: 'success' });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } else {
      setFeedback({ type: 'error', text: result.message });
      pushToast({ title: 'Submission failed', description: result.message, variant: 'error' });
    }
  };

  return (
    <PageTransition className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Contact · {profileData.brand}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Get in Touch
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Reach out regarding software engineering roles, project collaborations, or technical
            consultations. {profileData.availabilityNote}.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7 min-w-0">
            <Card className="p-5 sm:p-8 min-w-0">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="bot-field">Leave this field empty</label>
                  <input
                    id="bot-field"
                    name="bot-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-primary)]"
                    >
                      Name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`h-10 w-full rounded-lg border bg-[var(--nested)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-border)] transition-colors ${
                        errors.name ? 'border-rose-500/60' : 'border-[var(--border-subtle)]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-primary)]"
                    >
                      Email <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`h-10 w-full rounded-lg border bg-[var(--nested)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-border)] transition-colors ${
                        errors.email ? 'border-rose-500/60' : 'border-[var(--border-subtle)]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Subject <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    aria-required="true"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Engineering opportunity, technical consultation, or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className={`h-10 w-full rounded-lg border bg-[var(--nested)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-border)] transition-colors ${
                      errors.subject ? 'border-rose-500/60' : 'border-[var(--border-subtle)]'
                    }`}
                  />
                  {errors.subject && (
                    <p id="error-subject" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-primary)]"
                  >
                    Message <span className="text-[var(--accent)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context about the role, project scope, or question..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`w-full rounded-lg border bg-[var(--nested)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-border)] transition-colors resize-y ${
                      errors.message ? 'border-rose-500/60' : 'border-[var(--border-subtle)]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {feedback && (
                  <div
                    role={feedback.type === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      feedback.type === 'success'
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                        : 'border-rose-500/35 bg-rose-500/10 text-[var(--text-primary)]'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}

                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </Reveal>

          {/* Direct Channels & Identity */}
          <Reveal delay={0.08} className="space-y-5 lg:col-span-5 min-w-0">
            <Card className="p-5 sm:p-6 space-y-4 min-w-0">
              <div className="space-y-0.5">
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  Direct Channels
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {profileData.fullName} · {profileData.brand}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3 sm:p-3.5 min-w-0">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[var(--text-muted)]">Email</p>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="block truncate text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                      >
                        {profileData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer shrink-0 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5 hover:border-[var(--accent-border)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Linkedin className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-muted)]">LinkedIn</p>
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        linkedin.com/in/{profileData.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                </a>

                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5 hover:border-[var(--accent-border)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Github className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-muted)]">GitHub</p>
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        github.com/{profileData.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                </a>

                <a
                  href={profileData.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5 hover:border-[var(--accent-border)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-muted)]">
                        Portfolio · {profileData.brand}
                      </p>
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        johnkyle-portfolio.netlify.app
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                </a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5">
                    <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-muted)]">Location</p>
                      <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                        South Cotabato, PH
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5">
                    <Clock className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[var(--text-muted)]">Timezone</p>
                      <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                        {profileData.timezone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-3">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">
                Prefer a Scheduled Call?
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Choose a dedicated consultation type for career discussions, architecture reviews,
                or project discovery.
              </p>
              <Link to="/book" className={buttonClasses('secondary', 'md', 'w-full')}>
                <Calendar className="h-4 w-4" />
                Go to Consultation Booking
              </Link>
            </Card>
          </Reveal>
        </div>
      </div>
    </PageTransition>
  );
}
