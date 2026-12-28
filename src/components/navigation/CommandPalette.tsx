import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Wrench,
  Mail,
  Calendar,
  FileText,
  Sparkles,
  Sun,
  Moon,
  ArrowRight,
} from 'lucide-react';
import { useUIState } from '@/hooks/useUIState';
import { useTheme } from '@/hooks/useTheme';
import { projectsData } from '@/data/projects';
import { cn } from '@/lib/utils';

interface CommandItem {
  id: string;
  label: string;
  group: 'Navigation' | 'Actions' | 'Projects';
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const { commandPaletteOpen, closeCommandPalette } = useUIState();
  const { theme, toggleTheme } = useTheme();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const go = (route: string) => () => {
      navigate(route);
      closeCommandPalette();
    };

    const base: CommandItem[] = [
      { id: 'home', label: 'Go to Home', group: 'Navigation', keywords: 'home start landing', icon: Home, onSelect: go('/') },
      { id: 'about', label: 'Open About', group: 'Navigation', keywords: 'about bio philosophy education', icon: User, onSelect: go('/about') },
      { id: 'experience', label: 'View Experience', group: 'Navigation', keywords: 'experience career timeline capitol eulap lariosa', icon: Briefcase, onSelect: go('/experience') },
      { id: 'projects', label: 'Explore Projects', group: 'Navigation', keywords: 'projects case studies portfolio work', icon: FolderKanban, onSelect: go('/projects') },
      { id: 'services', label: 'View Services', group: 'Navigation', keywords: 'services consulting backend api database', icon: Wrench, onSelect: go('/services') },
      { id: 'contact', label: 'Contact', group: 'Navigation', keywords: 'contact email message reach', icon: Mail, onSelect: go('/contact') },
      { id: 'book', label: 'Book a Consultation', group: 'Navigation', keywords: 'book schedule meeting call cal.com', icon: Calendar, onSelect: go('/book') },
      { id: 'resume', label: 'View Resume / CV', group: 'Navigation', keywords: 'resume cv pdf download', icon: FileText, onSelect: go('/resume') },
      {
        id: 'assistant',
        label: 'Open JK AI Assistant',
        group: 'Actions',
        keywords: 'jk ai assistant chat voice guide',
        icon: Sparkles,
        onSelect: go('/ai'),
      },
      {
        id: 'theme',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        group: 'Actions',
        keywords: 'theme dark light appearance mode toggle',
        icon: theme === 'dark' ? Sun : Moon,
        onSelect: () => {
          toggleTheme();
          closeCommandPalette();
        },
      },
    ];

    const projectItems: CommandItem[] = projectsData.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.name,
      group: 'Projects',
      keywords: `${p.name} ${p.category} ${p.technologies.join(' ')}`,
      icon: ArrowRight,
      onSelect: go(`/projects/${p.slug}`),
    }));

    return [...base, ...projectItems];
  }, [navigate, closeCommandPalette, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (commandPaletteOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setSelectedIndex(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
  }, [commandPaletteOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const activeItem = filtered[selectedIndex];
    if (!activeItem) return;
    const optionEl = listRef.current?.querySelector<HTMLElement>(
      `#cmd-option-${activeItem.id}`
    );
    optionEl?.scrollIntoView({ block: 'nearest' });
  }, [commandPaletteOpen, filtered, selectedIndex]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCommandPalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        filtered[selectedIndex]?.onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, closeCommandPalette, filtered, selectedIndex]);

  if (!commandPaletteOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeCommandPalette();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search aria-hidden="true" className="h-4 w-4 text-[var(--accent)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={
              filtered[selectedIndex] ? `cmd-option-${filtered[selectedIndex].id}` : undefined
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, project, or action..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--nested)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div
          ref={listRef}
          id="command-palette-listbox"
          className="max-h-80 overflow-y-auto p-2"
          role="listbox"
        >
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              No matching commands for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  id={`cmd-option-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.onSelect}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer',
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--nested)]'
                  )}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0',
                        active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      )}
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--nested)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Execute</span>
            <span>ESC Close</span>
          </div>
          <span>JKO Tech</span>
        </div>
      </div>
    </div>
  );
}
