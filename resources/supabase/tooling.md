# Supabase Tooling

Use this guide when you need the right surrounding tools to make a Supabase-backed workflow safer and easier to verify.

## How MCP Servers Help

MCP servers are especially useful in Supabase workflows because they expose real backend state.

High-value examples:

- inspect tables, relationships, and policies
- compare the intended schema with the actual schema
- review logs for auth, database, or Edge Function failures
- generate types after changes
- inspect advisors for security and performance issues

Why this matters:

- the most expensive Supabase mistakes usually come from wrong assumptions about the current state

## How Plugins Help

Plugins help when your editor or AI platform already offers a supported Supabase integration.

They are useful for:

- speeding up initial connection
- exposing provider-specific features with less custom setup
- standardizing common team workflows

Use plugins to reduce friction, but still review all migrations, policies, and secret handling decisions carefully.

## How Skills Help

Skills help enforce the process around a Supabase-backed workflow.

Useful skill patterns:

- planning schema or integration work before implementation
- reviewing SQL and policy changes before applying them
- debugging auth, RLS, or data flow issues systematically
- turning findings into remediation steps

Skills matter because backend mistakes are easy to ship and harder to unwind later.

## Useful Supabase Support Resources

Useful tooling and references around a Supabase-backed project include:

- a Supabase plugin or MCP connection for schema, logs, and backend visibility
- GitHub for versioning and reviewing schema-related code changes
- browser testing tools for validating auth and data flows end to end
- troubleshooting and remediation skills when policies or queries behave unexpectedly

Useful docs:

- [Supabase Docs](https://supabase.com/docs)
- [Supabase MCP Guide](https://supabase.com/docs/guides/getting-started/mcp)
- [Supabase AI Prompts](https://supabase.com/guides/getting-started/ai-prompts)
