import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, siteConfig } from '@/data';
import ProjectDetail from './project-detail';
import JsonLd from '@/components/layout/json-ld';
import { projectSchema } from '@/lib/structured-data';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  const title = `${project.title} | ${siteConfig.author}`;
  const description =
    [project.description, project.context].filter(Boolean).join(' ') ||
    project.longDescription ||
    siteConfig.description;
  const url = `${siteConfig.url}/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <ProjectDetail project={project} />
    </>
  );
}
