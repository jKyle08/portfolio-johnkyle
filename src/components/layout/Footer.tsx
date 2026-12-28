import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Sparkles, ArrowUpRight } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { useUIState } from '@/hooks/useUIState';

export function Footer() {
  const { theme } = useTheme();
  const { openCommandPalette } = useUIState();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface)]/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-3 group" aria-label="JKO Tech Home">
              <img
                src={theme === 'dark' ? profileData.logoDarkUrl : profileData.logoLightUrl}
                alt="JKO Tech"
                width={140}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain transition-opacity group-hover:opacity-90"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
              {profileData.positioning}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/about" className="hover:text-[var(--accent)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[var(--accent)] transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--accent)] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[var(--accent)] transition-colors">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Engage */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Connect &amp; Explore
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/book" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  Book a Consultation <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent)] transition-colors">
                  Contact Form
                </Link>
              </li>
              <li>
                <Link to="/resume" className="hover:text-[var(--accent)] transition-colors">
                  Resume / CV
                </Link>
              </li>
              <li>
                <Link
                  to="/ai"
                  className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Talk to JK Assistant
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profileData.brand} · {profileData.fullName}. All rights reserved.
          </p>
          <p className="font-mono flex flex-wrap items-center gap-1.5">
            <span>{profileData.location}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={openCommandPalette}
              className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>Quick Search</span>
              <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--nested)] px-1.5 py-0.5 text-[10px]">
                Ctrl+K
              </kbd>
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
