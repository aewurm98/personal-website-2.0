import { aboutData, experiences, heroData, projects, research, siteConfig } from '@/data';
import type { Project } from '@/types';
import { projectDateLabel, sortProjects } from '@/lib/utils';

/**
 * Plain-text / Markdown views of site data for AI agents (llms.txt and the MCP endpoint).
 * Everything here is derived from src/data so agents see exactly what the site shows.
 */

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

export function projectUrl(project: Project): string {
  return `${siteConfig.url}/projects/${project.slug}`;
}

export function listedProjects(): Project[] {
  return sortProjects(projects);
}

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectSummary(project: Project) {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.description,
    context: project.context ?? null,
    term: projectDateLabel(project, 'long'),
    url: projectUrl(project),
  };
}

export function projectMarkdown(project: Project): string {
  const lines: string[] = [`## ${project.title}`, ''];
  if (project.context) lines.push(`*${project.context}*`, '');
  if (project.description) lines.push(project.description, '');
  if (project.longDescription) lines.push(collapse(project.longDescription), '');
  if (project.contributions?.length) {
    lines.push('What I built:', ...project.contributions.map((c) => `- ${c}`), '');
  }
  lines.push(`Stack: ${project.technologies.join(', ')}`);
  const links = [
    `[Project page](${projectUrl(project)})`,
    ...(project.githubUrl ? [`[Code](${project.githubUrl})`] : []),
    ...(project.liveUrl ? [`[Live site](${project.liveUrl})`] : []),
    ...(project.links ?? []).map((l) => `[${l.label}](${l.url.startsWith('/') ? siteConfig.url + l.url : l.url})`),
  ];
  lines.push(`Links: ${links.join(' | ')}`, '');
  return lines.join('\n');
}

export function profileMarkdown(): string {
  const lines = [
    `## ${heroData.name}`,
    '',
    `${heroData.title}. ${heroData.subtitle}.`,
    '',
    heroData.description,
    '',
    collapse(aboutData.description),
    '',
    'Education:',
    ...aboutData.education.map((e) => `- ${e.degree}, ${e.institution} (${e.year})`),
    '',
    'Recent experience:',
    ...experiences.map(
      (e) => `- ${e.position}, ${e.company} (${e.startDate} to ${e.current ? 'present' : e.endDate})`
    ),
    '',
    'Research:',
    ...research.map((e) => `- ${e.position}, ${e.company} (${e.startDate} to ${e.endDate})`),
    '',
    `Links: ${[siteConfig.url, ...siteConfig.socialLinks.map((l) => l.url)].join(' | ')}`,
    '',
  ];
  return lines.join('\n');
}

/** /llms.txt per llmstxt.org: H1, blockquote summary, then H2 link lists */
export function llmsTxt(): string {
  const featured = listedProjects().filter((p) => p.order);
  const others = listedProjects().filter((p) => !p.order);
  const item = (p: Project) => `- [${p.title}](${projectUrl(p)}): ${p.description || p.context || ''}`.trim();
  return [
    `# ${heroData.name}`,
    '',
    `> ${heroData.title}. ${heroData.description}`,
    '',
    `This file lists the canonical pages of ${siteConfig.url} for AI agents. Full text of every project is at ${siteConfig.url}/llms-full.txt, and a read-only MCP server is available at ${siteConfig.url}/api/mcp.`,
    '',
    '## Selected projects',
    '',
    ...featured.map(item),
    '',
    '## Pages',
    '',
    `- [Home](${siteConfig.url}): about, experience, skills and contact`,
    `- [Projects](${siteConfig.url}/#projects): every project, each anchored by its slug (/#steward, /#aera, ...)`,
    '',
    '## Optional',
    '',
    ...others.map(item),
    '',
  ].join('\n');
}

export function llmsFullTxt(): string {
  return [
    `# ${heroData.name}`,
    '',
    profileMarkdown(),
    '# Projects',
    '',
    ...listedProjects().map(projectMarkdown),
  ].join('\n');
}
