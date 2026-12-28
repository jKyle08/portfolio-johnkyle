import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { projectsData, PROJECT_CATEGORIES, PROJECT_SECTIONS } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Badge } from '@/components/ui/Badge';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types/portfolio';

export function ProjectsPage() {
  useDocumentMeta(
    'Projects | JKO Tech — John Kyle Lastimosa',
    'Explore enterprise systems, live booking and showcase websites, web applications, and developer tools built by John Kyle Lastimosa.'
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projectsData.length };
    for (const category of PROJECT_CATEGORIES) {
      if (category === 'All') continue;
      counts[category] = projectsData.filter((p) => p.categories.includes(category)).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const groupedSections = useMemo(() => {
    const bySlug = new Map(projectsData.map((p) => [p.slug, p]));
    return PROJECT_SECTIONS.map((section) => ({
      ...section,
      items: section.slugs
        .map((slug) => bySlug.get(slug))
        .filter((p): p is (typeof projectsData)[number] => Boolean(p)),
    })).filter((section) => section.items.length > 0);
  }, []);

  const showGroupedView = selectedCategory === 'All' && query.trim() === '';

  return (
    <PageTransition className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Engineering Case Studies &amp; Project Gallery
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Projects
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            Featured technical case studies covering enterprise healthcare, independent product development, and local-first developer tooling—followed by interactive website demonstrations and open-source experiments.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]'
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'font-mono text-[10px]',
                      active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or stack..."
              aria-label="Search projects"
              className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] pl-9 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Content */}
        {showGroupedView ? (
          <div className="space-y-14">
            {groupedSections.map((section) => (
              <section key={section.id} aria-labelledby={`section-${section.id}`} className="space-y-6">
                <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      {section.eyebrow}
                    </p>
                    <h2
                      id={`section-${section.id}`}
                      className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
                    >
                      {section.title}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
                      {section.description}
                    </p>
                  </div>
                  <Badge variant="subtle" className="self-start sm:self-auto font-mono text-[11px]">
                    {section.items.length} {section.items.length === 1 ? 'project' : 'projects'}
                  </Badge>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      featuredVariant={Boolean(section.featuredCards)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-12 text-center space-y-2">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No projects match your current filter.
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
