import Link from 'next/link';
import { projects, siteConfig } from '@/data';
import ProjectCard from '@/components/ui/project-card';
import { sortProjects } from '@/lib/utils';

export default function ProjectsSection() {
  const selected = sortProjects(projects).filter((p) => p.order !== undefined);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-title fade-in">Selected Projects</div>
        <div className="section-subtitle fade-in delay-1">
          {siteConfig.sections.projects.subtitle}
        </div>

        <div className="projects-grid projects-grid-selected">
          {selected.map((project, index) => (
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
