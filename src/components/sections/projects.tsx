'use client';

import { projects, siteConfig } from '@/data';
import { useState } from 'react';
import Link from 'next/link';
import ProjectCard from '@/components/ui/project-card';
import { sortProjects } from '@/lib/utils';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('featured');

  const categories = [
    { id: 'featured', name: 'Featured' },
    { id: 'all', name: 'All Projects' }
  ];

  const sortedProjects = sortProjects(projects);

  const filteredProjects = activeFilter === 'all' 
    ? sortedProjects 
    : activeFilter === 'featured'
    ? sortedProjects.filter(project => project.featured)
    : sortedProjects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-title fade-in">{siteConfig.sections.projects.title}</div>
        <div className="section-subtitle fade-in delay-1">
          {siteConfig.sections.projects.subtitle}
        </div>

        <div className="filter-buttons fade-in delay-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              className="scale-in"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            />
          ))}
        </div>

        <div className="projects-view-all">
          <Link href="/projects" className="btn btn-secondary">
            {siteConfig.sections.projects.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
