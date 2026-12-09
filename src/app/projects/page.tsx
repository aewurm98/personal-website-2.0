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

  return (
    <section className="section projects projects-page">
      <div className="container">
        <h1 className="section-title">{siteConfig.sections.projects.title}</h1>
        <div className="projects-grid">
          {sorted.map((project) => (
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
