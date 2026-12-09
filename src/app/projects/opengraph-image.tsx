import { siteConfig } from '@/data';
import { renderOgCard, ogSize, ogContentType } from '@/lib/og';

export const alt = `Projects | ${siteConfig.author}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: siteConfig.author,
    title: 'Projects',
    subtitle: 'Steward, AERA, the aws-storage agent skill, and robust fine-tuning of GPT-2 with SMART regularization and LoRA.',
    tags: ['AI agents', 'Evaluation', 'Simulation', 'NLP'],
  });
}
