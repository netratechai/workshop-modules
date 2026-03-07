# Supabase Best Practices For LLM Workflows

Official docs:

- [Supabase MCP docs](https://supabase.com/docs/guides/getting-started/mcp)
- [Supabase AI prompts](https://supabase.com/guides/getting-started/ai-prompts)

This guide is aimed at workshops where an LLM is helping build or inspect a Supabase-backed app.

## Non-Negotiables

### 1. Do Not Use Production Data

Use:

- a dedicated demo project
- a staging project
- a branch or isolated development environment

Why:

- Supabase explicitly warns that MCP is for development and testing, not production data access

### 2. Scope MCP Access Tightly

Good defaults:

- use `project_ref`
- use `read_only=true` during discovery
- enable only the `features` you actually need

Why:

- smaller scope means less risk and less accidental damage

### 3. Review SQL Before Running It

Even if the SQL came from Lovable or another model, still review:

- table and column names
- foreign keys
- nullability
- uniqueness
- indexes
- policy assumptions

### 4. Treat RLS As Part Of The Feature

If a feature stores user data, the implementation is incomplete until RLS is defined and tested.

Check:

- who can select
- who can insert
- who can update
- who can delete
- whether service-role logic is separated from end-user logic

### 5. Keep Secrets In Edge Functions Or Secret Managers

Do not:

- place API keys in client-side code
- rely on the model to remember what is secret and what is public

Do:

- store secrets server-side
- call third-party APIs from Edge Functions when privileged access is needed

## High-Value Uses Of Supabase MCP

Use MCP when you need facts, not guesses.

Great uses:

- list tables and inspect relationships
- compare expected schema with real schema
- check logs for auth, database, or function failures
- generate TypeScript types after migrations
- inspect advisors for performance or security issues

Weak use:

- blindly asking it to change the database without first understanding the current state

## A Strong Prompt Shape

Good prompts usually include:

- the product goal
- the exact tables or entities involved
- the access rules
- the expected user roles
- the need for indexes, policies, and types

Example:

```text
Design the Supabase schema for a task app with organizations, projects, and tasks.

Requirements:
- users belong to one or more organizations
- users can only see data for organizations they belong to
- tasks belong to projects
- projects belong to organizations

Please provide:
- table definitions
- relationships
- indexes
- RLS policies
- a short explanation of the access model
- a checklist of what I should verify before applying this in Supabase
```

## Recommended Workflow

1. Explore the current schema with MCP in read-only mode.
2. Ask the model to propose the smallest schema change.
3. Review the SQL manually.
4. Apply the migration in a safe environment.
5. Generate or refresh TypeScript types.
6. Test the real app flow.
7. Check logs and advisors if anything behaves strangely.

## Common Failure Modes

- one table trying to do too many jobs
- missing foreign keys
- weak or missing unique constraints
- RLS written after the UI is already "done"
- debugging only in the frontend when the real issue is policy or schema related
- assuming a successful insert means the read policy is also correct

## Good Questions To Ask An LLM

- What assumptions are you making about ownership and access?
- Which columns should be indexed?
- Which fields should be unique?
- What policies are required for create, read, update, and delete?
- What should stay client-side and what should move to an Edge Function?
- What test cases would prove the policies are correct?

## What To Teach In The Workshop

Teach attendees that Supabase plus an LLM is powerful because it shortens the path to a working backend.

Also teach them that:

- the database is still a real database
- auth rules are still real security rules
- generated SQL is still code that deserves review
