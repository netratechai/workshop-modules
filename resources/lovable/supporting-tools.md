# Supporting Tools Around Lovable

Use this guide when Lovable needs help from documentation, MCP servers, plugins, skills, or a code-owned workflow.

## Use Documentation When

- you need the current API for a framework or service
- setup steps should not be guessed
- you want to confirm that an integration pattern is still valid

Useful references:

- [Lovable Docs](https://docs.lovable.dev)
- [Lovable Prompting Guide](https://docs.lovable.dev/prompting)
- [Lovable Supabase Integration](https://docs.lovable.dev/integrations/supabase)
- [Supabase Docs](https://supabase.com/docs)

## Use MCP Servers When

- you need current docs or project context
- you want browser testing instead of relying on screenshots
- you want repository visibility after exporting code
- you need to inspect a Supabase project directly

Why this matters:

- Lovable is fast at generation
- MCP is what keeps that speed grounded in reality

## Use Plugins When

- you want a faster supported connection to services like GitHub or Supabase
- you want less manual setup for common integrations
- the platform already has a packaged integration that does what you need

Examples:

- a Supabase integration can speed up backend connection and auth setup
- a GitHub integration can help with handoff and repository visibility
- a docs or design integration can provide better source context for the model

## Use Skills When

- you want a better prompting process
- you want stronger review habits
- you need a more reliable debugging or troubleshooting loop
- you want a repeatable handoff process

Good skill usage is about process, not just capability.

## When To Move From Lovable To Code

Switch into a code-owned workflow when:

- the project needs reliable source control
- you want Claude or Codex to work on the real repository
- you need local testing and more granular edits
- you need deeper control over Supabase, environment variables, or third-party integrations
- you want to host or preview the app outside the generator

Read `../developer-workflows/README.md` for the next phase.
