# GitHub And Local Development

Use this guide when a project needs to move from generated output into a repository and local runtime that an agent can inspect, test, and change safely.

## Why This Matters

Working only inside a generation tool is fast, but it limits what an agent can verify.

Moving the project into GitHub and a local development environment gives agents access to:

- version history
- diffs and pull requests
- direct access to environment variables and runtime configuration
- local testing and debugging
- finer control over database, authentication, hosting, and third-party integrations

## Core CLI Tools Agents Can Use

### `git`

Use `git` when the agent needs:

- branch state
- diffs
- commit history
- staged and unstaged changes
- worktree setup for isolated sessions

Good for:

- understanding current repo state before edits
- leaving clean progress artifacts between sessions
- isolating experimental work

### `gh`

Use GitHub CLI when the agent needs:

- pull request context
- issue context
- review comments
- branch and remote visibility

Good for:

- reviewing the actual PR instead of pasted diffs
- checking what changed since the branch diverged
- reading discussion around a bug or feature

### Package Manager And App Scripts

Use the project’s existing package manager and scripts when the agent needs:

- dependency installation
- development server startup
- builds
- tests
- linting and type checks

Typical tools:

- `npm`
- `pnpm`
- `yarn`
- `bun`

These are the main entry points for agents to prove that a local app actually runs.

### Browser Automation And Runtime Inspection

Use browser automation or browser-aware MCP tooling when the agent needs:

- real user-flow validation
- responsive checks
- form submission verification
- reproduction of UI and auth issues

Browser verification matters because local app state is often very different from what the generated code suggests.

## Agent-Friendly Workflow

In a code-owned workflow, agents should usually be able to:

1. inspect repository state
2. inspect remote context
3. install dependencies
4. start the app locally
5. test the real flow
6. leave small, reviewable changes

## Check The Supabase Connection From Code

When a local app is not behaving correctly, an agent should verify:

- the project URL points at the intended Supabase project
- the anon key and any service credentials are coming from the right environment
- authentication providers are configured as expected
- the required tables, policies, and storage buckets exist
- the error is not actually an RLS or schema issue

If the UI looks correct but data is missing, the agent should inspect backend state before rewriting the frontend.

## Useful References

- [GitHub Docs](https://docs.github.com)
- [GitHub CLI Manual](https://cli.github.com/manual/)
- [Supabase Docs](https://supabase.com/docs)
