import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  FileText,
  Search,
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useUIState } from '@/hooks/useUIState';
import { profileData } from '@/data/profile';
import { buttonClasses } from '@/components/ui/Button';
import { MOTION_EASE, MOTION_DURATION } from '@/components/motion/motionTokens';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { openCommandPalette } = useUIState();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isAiRoute = location.pathname === '/ai' || location.pathname === '/assistant';
  const isResumeRoute = location.pathname === '/resume';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.out }}
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'jko-glass border-b border-[var(--border-subtle)] shadow-[var(--shadow-card)]'
          : 'bg-[var(--bg)]/80 backdrop-blur-md border-b border-transparent'
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-200',
          scrolled ? 'h-14' : 'h-16'
        )}
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
          aria-label="JKO Tech Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--nested)] p-1.5 group-hover:border-[var(--accent)] transition-colors">
            <img
              src={profileData.monogramUrl}
              alt="JKO Tech logo"
              width={24}
              height={24}
              decoding="async"
              className={cn(
                'h-full w-full object-contain transition-transform duration-200 group-hover:scale-105',
                theme === 'dark' && 'invert'
              )}
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              JKO <span className="text-[var(--accent)]">Tech</span>
            </span>
            <span className="text-[11px] text-[var(--text-muted)] hidden sm:inline">
              John Kyle Lastimosa
            </span>
          </div>
        </Link>

        {/* Desktop Navigation with Smooth Active Pill */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="jko-nav-active-pill"
                      transition={prefersReduced ? { duration: 0 } : MOTION_EASE.spring}
                      className="absolute inset-0 -z-10 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Command Palette (Ctrl+K)"
            title="Command Palette (Ctrl+K)"
            className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-2.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="font-mono text-[11px] text-[var(--text-muted)]">Ctrl K</kbd>
          </button>

          <Link
            to="/ai"
            aria-label="Open JK AI Assistant"
            aria-current={isAiRoute ? 'page' : undefined}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 text-xs font-medium transition-colors',
              isAiRoute
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]'
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>JK AI</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: prefersReduced ? 0 : -45, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: prefersReduced ? 0 : 45, scale: 0.75 }}
                transition={{ duration: prefersReduced ? 0 : 0.18, ease: MOTION_EASE.out }}
                className="inline-flex items-center justify-center"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link
            to="/resume"
            aria-label="View Resume"
            aria-current={isResumeRoute ? 'page' : undefined}
            className={cn(
              buttonClasses(isResumeRoute ? 'primary' : 'secondary', 'sm'),
              'hidden sm:inline-flex'
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: MOTION_EASE.out }}
            className="lg:hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
          >
            <div className="px-4 py-4">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--nested)]'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-2">
                <Link to="/resume" className={cn(buttonClasses('primary', 'md'), 'w-full')}>
                  <FileText className="h-4 w-4" />
                  View Resume
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/ai"
                    className={cn(buttonClasses('outline', 'sm'), 'w-full')}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    JK AI
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openCommandPalette();
                    }}
                    className={cn(buttonClasses('secondary', 'sm'), 'w-full')}
                  >
                    <Search className="h-3.5 w-3.5" />
                    Quick Search
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
