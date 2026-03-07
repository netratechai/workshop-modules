# Recommended MCP Stack

Use this guide when you want to decide which MCP connections are worth setting up first.

## Why MCP Servers Matter

MCP servers are high leverage because they let the model:

- inspect facts instead of guessing
- work with current documentation instead of outdated memory
- validate user-visible behavior in the browser
- compare intended system state with actual system state
- move from broad suggestions to targeted actions

## Recommended Stack For This Library

If you are building with Lovable, GitHub, local development tools, and Supabase, these are the highest-value connections to start with:

1. A docs or context server for current API and framework references.
2. A GitHub server for repository, issue, and pull request context.
3. A browser automation server for real user-flow validation.
4. A Supabase MCP server when backend state, schema, logs, or policies matter.
5. A filesystem or code search server when you need direct project inspection.

This combination gives you both generation and verification, which is where most of the real value comes from.

## How MCP Helps At Different Stages

### While Using Lovable

Use MCP to:

- pull in clearer source documentation
- ground the model with product or project context
- test generated flows in a real browser
- compare generated assumptions with real Supabase state

### After Moving Into Code

Use MCP to:

- inspect the repository directly
- review pull requests and diffs
- trace where logic lives in the codebase
- run browser-driven checks against a local app
- investigate Supabase issues with real logs and schema state

## Common Mistakes

- connecting too many servers before you know why you need them
- granting broad access when read-only access would be enough
- using MCP as a substitute for reviewing the model's reasoning
- asking the model to act before it has inspected the current state
- ignoring browser or backend evidence because the generated code looks plausible

## Useful Reference Docs

- [Model Context Protocol](https://modelcontextprotocol.io)
- [GitHub Docs](https://docs.github.com)
- [Supabase Docs](https://supabase.com/docs)
- [Docker Docs](https://docs.docker.com)
