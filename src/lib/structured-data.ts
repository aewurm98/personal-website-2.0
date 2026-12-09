import { aboutData, heroData, siteConfig } from '@/data';
import type { Project } from '@/types';

/** schema.org Person built only from existing site data */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: heroData.name,
    url: siteConfig.url,
    jobTitle: heroData.title,
    description: heroData.description,
    alumniOf: aboutData.education.map((edu) => ({
      '@type': 'CollegeOrUniversity',
      name: edu.institution,
      url: edu.institutionUrl,
    })),
    sameAs: siteConfig.socialLinks.map((link) => link.url),
  };
}

/** schema.org CreativeWork for a project page */
export function projectSchema(project: Project) {
  const url = `${siteConfig.url}/projects/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.title,
    description: project.longDescription || project.description,
    url,
    keywords: project.technologies.join(', '),
    ...(project.dateLabel && { temporalCoverage: project.dateLabel }),
    ...(project.githubUrl && { codeRepository: project.githubUrl }),
    author: { '@type': 'Person', name: heroData.name, url: siteConfig.url },
  };
}
