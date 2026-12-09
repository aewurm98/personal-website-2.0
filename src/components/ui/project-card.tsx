import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/types';
import { projectDateLabel } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  /** Sets the card's id to the project slug so /projects#<slug> scrolls to it */
  anchor?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function ProjectCard({ project, anchor = false, className = '', style }: ProjectCardProps) {
  return (
    <Link
      id={anchor ? project.slug : undefined}
      href={`/projects/${project.slug}`}
      className={`project-card ${className}`}
      style={style}
    >
      <div className="project-image">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={450}
            className="project-thumbnail"
            style={{
              objectFit: 'contain',
              width: '100%',
              height: '100%',
              backgroundColor: 'rgb(243 244 246)'
            }}
          />
        ) : (
          <span className="project-image-fallback" aria-hidden="true">
            {project.title}
          </span>
        )}
        {project.status === 'in-progress' && (
          <div className="project-badges">
            <div className="project-in-progress">In Progress</div>
          </div>
        )}
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        {project.context && <p className="project-context">{project.context}</p>}
        {project.description && <p className="project-description">{project.description}</p>}

        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="project-footer">
          <span className="project-date">{projectDateLabel(project)}</span>
          <span className="project-link">View Details →</span>
        </div>
      </div>
    </Link>
  );
}
