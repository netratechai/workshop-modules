# Recommended MCP Servers

If you only demo a small MCP stack in the workshop, use these:

1. Supabase MCP
2. A docs or context server
3. A browser automation server
4. One team-context connector inside Lovable, such as Notion, Linear, Jira, or Miro

These four cover the full loop:

- understand the product context
- build the UI quickly
- inspect and evolve the backend safely
- validate behavior end to end

## 1. Supabase MCP

Official docs:

- [Supabase MCP docs](https://supabase.com/docs/guides/getting-started/mcp)

Why it is high leverage:

- lets the model inspect schema and tables with less guessing
- supports SQL execution and migrations
- can generate TypeScript types from your schema
- exposes logs and advisors for debugging
- can help with Edge Functions and docs lookup

Best workshop use cases:

- ask what tables exist and how they relate
- inspect whether RLS is missing or incomplete
- review logs after a failing auth or function flow
- generate types after schema changes
- compare the intended schema with the actual database

Strong demo prompts:

```text
Use Supabase MCP to list the tables in this project, summarize the relationships, and tell me what looks incomplete for a production-ready app.
```

```text
Use Supabase MCP to inspect this schema and suggest missing indexes, missing RLS policies, and any columns that should probably be nullable or unique.
```

Guardrails:

- never connect it to production data for a live workshop
- prefer `read_only=true` when exploring
- scope it to a single project with `project_ref`
- limit enabled `features` to the smallest useful set
- use a Supabase branch or a dedicated demo project

Good defaults:

- hosted server: `https://mcp.supabase.com/mcp`
- local server with Supabase CLI: `http://localhost:54321/mcp`

## 2. Docs Or Context Server

Why it matters:

- stops the model from inventing outdated APIs
- gives you current docs for Supabase, framework libraries, and SDKs
- works well when Lovable has generated code but you want to verify the underlying API usage

Best workshop use cases:

- checking current Supabase auth APIs
- checking storage, realtime, or Edge Function docs
- validating framework-specific syntax before editing exported code

Strong demo prompts:

```text
Fetch the current Supabase docs for auth and show me the safest pattern for email login plus protected routes.
```

```text
Look up the current docs for realtime subscriptions and give me the smallest correct example for a chat-style feature.
```

## 3. Browser Automation Server

Why it matters:

- validates what the user actually sees
- catches auth, routing, and state bugs the model may miss by reading code
- is perfect after Lovable generates a flow and after Supabase wiring is added

Best workshop use cases:

- test sign up, sign in, sign out
- verify loading, empty, success, and error states
- confirm a form really writes data and the UI updates
- reproduce a bug before asking the model to fix it

Strong demo prompts:

```text
Open the app, create a new account, submit the main form, and tell me exactly where the flow breaks or feels confusing.
```

```text
Validate this dashboard in desktop and mobile widths, then list the top three UI or UX issues.
```

## 4. Local Filesystem And Code Search

Why it matters:

- helps the model inspect exported Lovable code or an existing repo
- makes it much easier to find auth logic, route guards, API calls, and schema usage
- complements browser testing with direct code visibility

Best workshop use cases:

- trace where Supabase keys are initialized
- find all uses of a table or policy-related query
- compare generated UI with real implementation details

Useful prompts:

```text
Search the repo for all Supabase client initialization points and explain which one is the true source of truth.
```

```text
Find every place this project reads or writes the `profiles` table and summarize the data flow.
```

## 5. Lovable Personal Connectors

Official docs:

- [Lovable MCP connectors](https://docs.lovable.dev/integrations/mcp-servers)

Lovable uses MCP servers as personal connectors. This is especially useful before code even exists.

High-value connectors for workshops:

- Notion for PRDs, specs, and workshop notes
- Linear or Jira for tickets and acceptance criteria
- Miro for flows and whiteboards
- n8n for workflow-backed demos
- Atlassian for Confluence plus Jira context

Best prompt pattern:

```text
Use the connected product docs and tickets as context. Build the smallest working version of this feature, keep the UI clean, and call out any assumptions you had to make.
```

## A Smallest Useful MCP Stack

If you want a clean, memorable setup for attendees, teach this stack:

- Lovable for rapid product and UI generation
- one team-context connector for better prompts
- Supabase MCP for database and backend visibility
- browser automation for verification

That combination is enough to move from idea to a working, testable app without pretending the model can safely guess everything.
