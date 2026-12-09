import type { MetadataRoute } from 'next';
import { projects, siteConfig } from '@/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: project.order ? 0.8 : 0.5,
    })),
  ];
}
