import { projects, siteConfig } from '@/data';
import { renderOgCard, ogSize, ogContentType } from '@/lib/og';

export const alt = `Project | ${siteConfig.author}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) {
    return renderOgCard({ eyebrow: siteConfig.author, title: 'Projects' });
  }
  return renderOgCard({
    eyebrow: project.context ?? `${siteConfig.author} | Projects`,
    title: project.title,
    subtitle: project.description,
    tags: project.technologies,
  });
}
