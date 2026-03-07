# Developer Workflows Reference

Use this folder when a project needs to move from AI-generated output into a codebase where agents can inspect, test, version, and improve it with more control.

## Use This Folder When

- the project needs GitHub and version control
- agents need access to the real repository and runtime
- you want local execution, logs, and browser validation
- you need stronger control over tooling, infrastructure, and troubleshooting

## Start With These Docs

- `github-and-local-dev.md` for the repository, runtime, and CLI tools agents can use to work against real code and a local app
- `agents-and-tooling.md` for Claude Code, Cursor CLI, plugins, skills, frontend-design resources, and agent-facing tooling
- `docker-and-troubleshooting.md` for Docker, local logs, backend evidence, and troubleshooting tools agents can use
- `parallel-workflows.md` for when to use a single session, subagents, or agent teams, plus the tradeoffs and setup notes for parallel execution

## Where To Go Next

- read `../supabase/README.md` for backend-specific setup and validation
- read `../mcp-servers/README.md` for tool connections and grounded context
- read `../readings/README.md` for broader workflow patterns

## What To Add Here

Useful additions include:

- high-value CLI tools agents can use in common stacks
- examples of environment variable layouts
- deployment notes for preview and production environments
- troubleshooting patterns that were hard to discover the first time
- links to good platform docs that reduce guesswork
