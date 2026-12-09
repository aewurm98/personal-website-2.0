import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import {
  findProject,
  listedProjects,
  profileMarkdown,
  projectMarkdown,
  projectSummary,
} from '@/lib/agent-content';

/**
 * Read-only MCP server for this portfolio. It exposes only content already
 * published on the site (src/data); there are no secrets, writes or outbound calls.
 */
const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      'get_profile',
      {
        title: 'Get profile',
        description: "Alex Wurm's summary, education and recent experience, as shown on alexwurm.com.",
        inputSchema: z.object({}),
        annotations: { readOnlyHint: true, openWorldHint: false },
      },
      async () => ({ content: [{ type: 'text', text: profileMarkdown() }] })
    );

    server.registerTool(
      'list_projects',
      {
        title: 'List projects',
        description:
          'List projects on alexwurm.com in display order. Set selected_only to true for the four selected Stanford and AWS projects.',
        inputSchema: z.object({
          selected_only: z.boolean().optional().describe('Only the selected projects (default false)'),
        }),
        annotations: { readOnlyHint: true, openWorldHint: false },
      },
      async ({ selected_only }) => {
        const items = listedProjects()
          .filter((p) => !selected_only || p.order)
          .map(projectSummary);
        return { content: [{ type: 'text', text: JSON.stringify(items, null, 2) }] };
      }
    );

    server.registerTool(
      'get_project',
      {
        title: 'Get project',
        description:
          'Full write-up of one project: description, what Alex built, stack and links. Use a slug from list_projects (e.g. steward, aera, aws-s3-skill, cs224n).',
        inputSchema: z.object({
          slug: z.string().min(1).max(64).describe('Project slug'),
        }),
        annotations: { readOnlyHint: true, openWorldHint: false },
      },
      async ({ slug }) => {
        const project = findProject(slug);
        if (!project) {
          const known = listedProjects().map((p) => p.slug).join(', ');
          return {
            isError: true,
            content: [{ type: 'text', text: `No project with slug "${slug}". Known slugs: ${known}` }],
          };
        }
        return { content: [{ type: 'text', text: projectMarkdown(project) }] };
      }
    );
  },
  { serverInfo: { name: 'alexwurm-portfolio', version: '1.0.0' } }
);

export { handler as GET, handler as POST, handler as DELETE };
