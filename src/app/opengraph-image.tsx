import { heroData, siteConfig } from '@/data';
import { renderOgCard, ogSize, ogContentType } from '@/lib/og';

export const alt = siteConfig.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: heroData.title,
    title: heroData.name,
    subtitle: heroData.description,
    tags: ['Projects', 'Experience', 'AI agents', 'Simulation'],
  });
}
