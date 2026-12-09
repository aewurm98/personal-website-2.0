'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { projects, siteConfig } from '@/data';
import type { Project } from '@/types';
import ProjectCard from '@/components/ui/project-card';
import { sortProjects } from '@/lib/utils';

const INITIAL_COUNT = 3;

const filters: { id: string; name: string; match: (p: Project) => boolean }[] = [
  { id: 'ai', name: 'AI & Agents', match: (p) => p.category === 'ai' },
  { id: 'web', name: 'Web & Mobile', match: (p) => p.category === 'web' || p.category === 'mobile' },
  { id: 'all', name: 'All Projects', match: () => true },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('ai');
  const [expanded, setExpanded] = useState(false);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const sorted = useMemo(() => sortProjects(projects), []);

  const filtered = sorted.filter(filters.find((f) => f.id === activeFilter)!.match);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hidden = filtered.length - visible.length;

  // Links like /#steward (from the CV, via /projects#steward, or "Back to projects") open the card's filter and scroll to it.
  const openFromHash = useCallback(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    const project = sorted.find((p) => p.slug === slug);
    if (!project) return;
    const filter = filters.find((f) => f.id !== 'all' && f.match(project)) ?? filters[filters.length - 1];
    setActiveFilter(filter.id);
    setExpanded(true);
    setHighlighted(slug);
    // Scroll once the page has finished loading, then again in case images above the card shift the layout.
    const scroll = () =>
      [0, 400, 1000].forEach((ms) =>
        setTimeout(() => {
          const card = document.getElementById(slug);
          if (!card) return;
          // Instant jump below the fixed nav; smooth scrolling can stall in background tabs.
          const top = card.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
        }, ms)
      );
    if (document.readyState === 'complete') scroll();
    else window.addEventListener('load', scroll, { once: true });
  }, [sorted]);

  // The highlight stays until the visitor clicks or taps anywhere.
  useEffect(() => {
    if (!highlighted) return;
    const clear = () => setHighlighted(null);
    window.addEventListener('pointerdown', clear, { once: true });
    return () => window.removeEventListener('pointerdown', clear);
  }, [highlighted]);

  useEffect(() => {
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [openFromHash]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-title fade-in">{siteConfig.sections.projects.title}</div>
        <div className="section-subtitle fade-in delay-1">{siteConfig.sections.projects.subtitle}</div>

        <div className="filter-buttons fade-in delay-2" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setActiveFilter(filter.id);
                setExpanded(false);
              }}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              anchor
              className={highlighted === project.slug ? 'is-linked' : ''}
            />
          ))}
        </div>

        {filtered.length > INITIAL_COUNT && (
          <div className="projects-view-all">
            <button type="button" className="btn btn-secondary" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Show fewer' : `Show ${hidden} more`}
            </button>
          </div>
        )}

        <p className="agent-note">
          AI agents can read this portfolio too: <a href="/llms.txt">llms.txt</a>, or connect an MCP client to{' '}
          <code>{`${siteConfig.url}/api/mcp`}</code>.
        </p>
      </div>
    </section>
  );
}
