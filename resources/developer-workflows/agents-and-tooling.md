# Agents And Tooling

Use this guide when you want coding agents to work against the real repository with better context, stronger tooling, and tighter review loops.

## Core Agent Entry Points

### Claude Code

Claude Code is useful when the agent needs:

- repository-aware code edits
- plugin marketplaces
- MCP integrations
- subagents
- agent teams
- project-level agent customization

Useful docs:

- [Claude Code overview](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Claude Code plugin marketplaces](https://code.claude.com/docs/en/discover-plugins)
- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code agent teams](https://code.claude.com/docs/en/agent-teams)

### Cursor CLI

Use `cursor-agent` when the agent needs:

- headless or scriptable execution
- print-mode analysis
- structured output for automation
- repeatable command-line workflows

This is especially useful when a workflow should run from scripts, CI, or repeated command-line tasks instead of only inside the editor.

Useful patterns:

- `cursor-agent -p` for print-mode execution
- `cursor-agent -p --force` when a scripted workflow should apply file changes
- structured output modes when the result needs to feed another automation step

### GitHub, MCP, And Runtime Tools

Once the project is local and versioned, agents become much more useful because they can work against:

- the real repository
- the real browser
- the real backend state
- the real project docs and issues

## Useful CLIs Around The Codebase

### `gh`

Use GitHub CLI for pull requests, issues, comments, review context, and remote branch state.

### `supabase`

Use the Supabase CLI when the agent needs local backend workflows, migrations, types, or project-linked inspection.

Useful reference:

- [Supabase CLI Docs](https://supabase.com/docs/guides/cli)

### `vercel`

Use the Vercel CLI when the agent needs preview deployment workflows, project linkage, or deployment inspection.

Useful reference:

- [Vercel CLI Docs](https://vercel.com/docs/cli)

## Parallel Workflows

When one session is too slow or the task has clearly independent parts, parallel work can help. The main choices are:

- a single session for sequential or tightly coupled work
- subagents for focused helpers that report back to the main session
- agent teams for more complex parallel work where teammates need to coordinate directly

Read `parallel-workflows.md` for the practical tradeoffs, setup notes, and when agent teams are worth the extra coordination cost.

## High-Value Agent Tooling

### GitHub

Use GitHub when the agent needs:

- source control
- pull requests
- issue tracking
- code review
- change history

GitHub matters because it gives the agent and the student a shared source of truth for the code.

### Supabase

Use Supabase tooling when the agent needs to:

- verify the app is connected to the right project
- inspect schema and policies
- check auth behavior
- review logs
- confirm environment variables and integration points

Read `../supabase/README.md` for the backend-specific workflow.

### MCP Servers

The most useful MCP servers in a code-owned workflow are:

- a GitHub server for repository and PR context
- a browser automation server for end-to-end verification
- a Supabase server for backend state, logs, and schema inspection
- a docs or context server for current framework and API documentation
- a filesystem or code search server when the editor does not already expose that well

Read `../mcp-servers/README.md` for how these fit together.

### Plugins

Plugins are useful when the platform already offers packaged integrations for services like GitHub, Supabase, Vercel, or design tools. They help agents gain capabilities without custom setup.

Useful reference:

- [Claude Code plugin marketplaces](https://code.claude.com/docs/en/discover-plugins)

### Skills

Skills help standardize how you work once the project is in code.

Useful categories:

- planning skills before larger changes
- frontend design and refinement skills when polishing exported UI
- troubleshooting and debugging skills when flows fail locally
- review and remediation skills when the app has security or data issues

If your environment exposes repo-specific skills, keep them focused on repeatable workflows rather than one-off hacks.

Useful reference:

- [Vercel skills ecosystem](https://vercel.com/changelog/introducing-skills-the-open-agent-skills-ecosystem)

## Frontend Design And Vercel-Style Workflow

Once the project is in code, design quality usually improves faster when the agent works in narrower loops:

- refine one component or route at a time
- review the real rendered result locally
- test responsive behavior before wider rollout
- use preview deployments when sharing changes

Useful resources:

- [Vercel Docs](https://vercel.com/docs)
- [GitHub Docs](https://docs.github.com)
- [Supabase Docs](https://supabase.com/docs)
- [Claude Code Docs](https://docs.anthropic.com/en/docs/claude-code/overview)

If the environment offers frontend-design or Vercel best-practice skills, those are good tools for agents to use when polishing the interface after the initial product flow is working.
