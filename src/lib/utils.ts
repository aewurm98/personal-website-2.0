import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  });
}

/**
 * Get relative time from date
 */
export function getRelativeTime(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffInMs = now.getTime() - past.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return `${Math.floor(diffInDays / 365)} years ago`;
}

/**
 * Smooth scroll to element
 */
export function scrollToElement(elementId: string): void {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * Get skill proficiency color
 */
export function getSkillColor(proficiency: number): string {
  if (proficiency >= 4) return 'text-green-600';
  if (proficiency >= 3) return 'text-yellow-600';
  return 'text-red-600';
}

/**
 * Get skill proficiency text
 */
export function getSkillText(proficiency: number): string {
  if (proficiency === 5) return 'Expert';
  if (proficiency === 4) return 'Advanced';
  if (proficiency === 3) return 'Intermediate';
  if (proficiency === 2) return 'Beginner';
  return 'Novice';
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Generate meta tags for SEO
 */
export function generateMetaTags(title: string, description: string, image?: string) {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [image] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

/**
 * Sort projects: those with an explicit `order` first (ascending),
 * then the rest by date, newest first.
 */
export function sortProjects<T extends { order?: number; date: string }>(list: readonly T[]): T[] {
  return [...list].sort((a, b) => {
    const ao = a.order ?? Number.POSITIVE_INFINITY;
    const bo = b.order ?? Number.POSITIVE_INFINITY;
    if (ao !== bo) return ao < bo ? -1 : 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

/**
 * Human-readable date for a project: its label if set, otherwise the formatted date.
 */
export function projectDateLabel(
  project: { date: string; dateLabel?: string },
  month: 'short' | 'long' = 'short'
): string {
  return (
    project.dateLabel ??
    new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month })
  );
}
