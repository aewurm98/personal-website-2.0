import type { Metadata } from 'next';
import { projects, siteConfig } from '@/data';
import { sortProjects } from '@/lib/utils';
import ProjectCard from '@/components/ui/project-card';

const title = `Projects | ${siteConfig.author}`;
const description =
  'Projects by Alex Wurm, including Steward, AERA, the aws-storage agent skill, and robust fine-tuning of GPT-2 with SMART regularization and LoRA.';
const url = `${siteConfig.url}/projects`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function ProjectsPage() {
  const sorted = sortProjects(projects);
  const selected = sorted.filter((p) => p.order !== undefined);
  const other = sorted.filter((p) => p.order === undefined);

  return (
    <section className="section projects projects-page">
      <div className="container">
        <h1 className="section-title">{siteConfig.sections.projects.title}</h1>
        <p className="section-subtitle">{siteConfig.sections.projects.subtitle}</p>

        <div className="projects-jump" role="navigation" aria-label="Jump to a project">
          {selected.map((p) => (
            <a key={p.slug} href={`#${p.slug}`}>{p.shortTitle ?? p.title}</a>
          ))}
          <a href="#other-projects">Other projects</a>
        </div>

        <h2 className="projects-group-title">Selected work: agents, evaluation and research</h2>
        <div className="projects-grid projects-grid-selected">
          {selected.map((project) => (
            <ProjectCard key={project.id} project={project} anchor />
          ))}
        </div>

        <h2 id="other-projects" className="projects-group-title">Other projects</h2>
        <div className="projects-grid">
          {other.map((project) => (
            <ProjectCard key={project.id} project={project} anchor />
          ))}
        </div>

        <p className="agent-note">
          This portfolio is also readable by AI agents: see <a href="/llms.txt">llms.txt</a> or connect an
          MCP client to <code>{`${siteConfig.url}/api/mcp`}</code>.
        </p>
      </div>
    </section>
  );
}
