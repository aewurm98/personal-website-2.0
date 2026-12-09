'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowLeft, ExternalLink, Github, Calendar, FileText } from 'lucide-react';
import type { Project } from '@/types';
import { projectDateLabel } from '@/lib/utils';
import SpendingGateSim from '@/components/ui/spending-gate-sim';

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const extraLinks = project.links ?? [];
  const hasLinks = Boolean(project.githubUrl || project.liveUrl || extraLinks.length);

  return (
    <>
      {/* Header */}
      <div className="project-detail-header">
        <div className="project-detail-header-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Full page load so the home page's projects section can open the right filter and scroll to this card */}
            <a href={`/#${project.slug}`} className="project-detail-link-item" style={{ display: 'inline-flex', marginBottom: '1rem' }}>
              <ArrowLeft className="project-detail-link-icon" />
              <span>Back to projects</span>
            </a>

            {project.status === 'in-progress' && (
              <div className="project-status-banner">
                <span>🚧 This project is currently in development</span>
              </div>
            )}
            
            <div className="project-detail-header-flex" style={{ marginTop: '1rem' }}>
              <div>
                <h1 className="project-detail-title">
                  {project.title}
                </h1>
                {project.description && (
                  <p className="project-detail-description">
                    {project.description}
                  </p>
                )}
                {project.context && (
                  <p className="project-detail-context">{project.context}</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Project Content */}
      <div className="project-detail-content">
        <div className="project-detail-grid">
          {/* Main Content */}
          <motion.div
            className="project-detail-main"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Project Image */}
            {project.image && (
            <div className="project-detail-image">
              <Image
                src={project.image}
                alt={project.title}
                width={1280}
                height={720}
                priority
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            )}

            {/* Project Description */}
            {project.longDescription && (
            <div className="project-detail-section">
              <h2>About This Project</h2>
              <p>{project.longDescription}</p>

              {project.slug === 'litera-ai' && (
                <>
                  <p style={{ marginTop: '0.75rem' }}>
                    Patient demo experience:{' '}
                    <a
                      href="https://patient-connect.replit.app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://patient-connect.replit.app
                    </a>
                  </p>
                  <p style={{ marginTop: '0.5rem' }}>
                    Demo login credentials: <strong>riverside_admin</strong> / <strong>Password123!</strong>
                  </p>
                </>
              )}
              
            </div>
            )}

            {/* What I built */}
            {project.contributions && project.contributions.length > 0 && (
              <div className="project-detail-section">
                <h2>What I Built</h2>
                <ul className="project-detail-contributions">
                  {project.contributions.map((item) => (
                    <li key={item}>
                      <span className="project-detail-feature-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Walkthrough */}
            {project.walkthrough && (
              <div className="project-detail-section">
                <h2>{project.walkthrough.title}</h2>
                <ol className="project-walkthrough">
                  {project.walkthrough.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {/* Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="project-detail-section">
                <h2>Screenshots</h2>
                <div className="project-gallery">
                  {project.gallery.map((item) => (
                    <figure key={item.src}>
                      <a href={item.src} target="_blank" rel="noopener noreferrer">
                        <Image
                          src={item.src}
                          alt={item.caption}
                          width={1600}
                          height={900}
                          style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                      </a>
                      <figcaption>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive simulation (Steward only) */}
            {project.slug === 'steward' && <SpendingGateSim />}

            {/* Features */}
            {project.features && project.features.length > 0 && (
            <div className="project-detail-section">
              <h2>Key Features</h2>
              <div className="project-detail-features">
                {(project.features || []).map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="project-detail-feature"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="project-detail-feature-dot" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="project-detail-sidebar"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Project Info */}
            <div className="project-detail-card">
              <h3>Project Details</h3>
              
              <div className="project-detail-info">
                <div className="project-detail-info-item">
                  <Calendar className="h-4 w-4" />
                  <span>{projectDateLabel(project, 'long')}</span>
                </div>
                
                <div className="project-detail-info-item">
                  <div style={{
                    width: '1rem',
                    height: '1rem',
                    borderRadius: '50%',
                    background: '#2563eb'
                  }} />
                  <span>
                    {project.category === 'web' && 'Web'}
                    {project.category === 'mobile' && 'Mobile'}
                    {project.category === 'ai' && 'AI/ML'}
                    {project.category === 'data' && 'Data'}
                    {project.category === 'other' && 'Other'}
                    {' '}Project
                  </span>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="project-detail-card">
              <h3>Technologies Used</h3>
              <div className="project-detail-tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {hasLinks && (
              <div className="project-detail-card">
                <h3>Project Links</h3>
                <div className="project-detail-links">
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-detail-link-item"
                    >
                      <Github className="project-detail-link-icon" />
                      <span>View Project</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-detail-link-item"
                    >
                      <ExternalLink className="project-detail-link-icon" />
                      <span>View Site</span>
                    </a>
                  )}
                  {extraLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-detail-link-item"
                    >
                      {link.url.toLowerCase().endsWith('.pdf') ? (
                        <FileText className="project-detail-link-icon" />
                      ) : (
                        <ExternalLink className="project-detail-link-icon" />
                      )}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
