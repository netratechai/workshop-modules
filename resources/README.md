# Resources

This directory is a shared reference library for building AI-assisted products and workflows. Use it when you need to set up a new project, improve an existing flow, or document patterns that other students can reuse later.

## Folder Guide

Each folder README is a short entry point for that topic:

- [`Lovable`](lovable/README.md) for using Lovable well and knowing when to move into code.
- [`Developer Workflows`](developer-workflows/README.md) for GitHub, local development, agents, Docker, and troubleshooting.
- [`Supabase`](supabase/README.md) for backend setup, validation, security, and tooling.
- [`MCP Servers`](mcp-servers/README.md) for MCP concepts, recommended connections, and safe usage.
- [`Skills`](skills/README.md) for building, testing, and distributing skills that teach Claude repeatable workflows.
- [`Readings`](readings/README.md) for papers, engineering writeups, and reusable workflow patterns.

## Suggested Paths

If you are starting with an idea in Lovable:

1. Read [`Lovable`](lovable/README.md)
2. Read [`Developer Workflows`](developer-workflows/README.md)
3. Read [`Supabase`](supabase/README.md)
4. Read [`MCP Servers`](mcp-servers/README.md)

If you already have code and want more control:

1. Read [`Developer Workflows`](developer-workflows/README.md)
2. Read [`Supabase`](supabase/README.md)
3. Read [`MCP Servers`](mcp-servers/README.md)

If you want broader patterns from papers and engineering writeups:

1. Read [`Readings`](readings/README.md)
2. Read [`Long-Running Agents`](readings/long-running-agents.md)
3. Read [`Security Review`](readings/security-review.md)
4. Read [`Automated Agents`](readings/automated-agents.md)

## Helpful External Docs

- [Claude Code plugin marketplaces](https://code.claude.com/docs/en/discover-plugins) for discovering and installing prebuilt plugins, including MCP-based integrations and workflow extensions.
- [Vercel skills ecosystem](https://vercel.com/changelog/introducing-skills-the-open-agent-skills-ecosystem) for discovering reusable agent skills and the `skills.sh` directory.

## Contributing

Keep `README.md` files short and put detailed material into focused `.md` files inside the same folder.

Prefer small, practical additions:

- add prompts that solved a real problem
- add setup notes that remove confusion
- add examples of good verification steps
- add pitfalls and how you fixed them
- add short summaries of useful papers, repos, or engineering posts
- add links from the folder `README.md` when you create a new deep-dive doc

Keep entries general enough that another student can reuse them in a different project.
