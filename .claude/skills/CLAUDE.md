# Security Workflow Methodology For Agents

This file tells the agent how to use the skills in this folder as a systematic methodology for
security work on browser-accessible applications, especially Lovable + Supabase projects.

The default sequence is:

1. discover and validate behavior
2. convert findings into a remediation-ready backlog
3. implement the smallest safe fixes
4. verify the original proof path no longer works

Do not jump straight to fixes unless the user has already provided a validated findings set.

## Core Rules

- **Methodology first:** Start from observed behavior, trust boundaries, and evidence. Do not begin with a canned vulnerability checklist.
- **Browser first:** For browser-accessible apps, use browser tooling as the primary interface for recon, navigation, screenshots, and user-visible state.
- **Evidence before claims:** Do not report a finding unless you can back it with a reproducible path, screenshots, request/response evidence, or both.
- **Safe by default:** Prefer passive or minimally invasive testing until scope and safety limits are clear.
- **Root cause over symptom:** When moving into backlog or remediation, group findings by underlying control failure rather than treating every symptom as a separate fix.
- **Fixes must be validated:** A remediation is not done until the original proof path is re-tested and adjacent regressions are checked.

## Use The Skills In This Order

### 1. `generic-app-vulnerability-scan`

Use this skill when the question is:

- what is exposed?
- what looks risky?
- what can be validated through browser-first testing?

This skill is for:

- surface mapping
- trust-boundary discovery
- hypothesis generation
- evidence-backed validation
- live documentation of findings and non-findings

Do not use it for direct remediation.

### 2. `generic-findings-to-remediation-backlog`

Use this skill when the question is:

- what should be fixed first?
- which findings share the same root cause?
- how do we turn raw scan output into safe implementation work?

This skill is for:

- normalizing findings
- grouping by root cause
- assigning the owning control plane
- defining validation and rollback expectations
- producing remediation-ready work items

Do not use it as a substitute for scanning or fixing.

### 3. `generic-supabase-remediation`

Use this skill when the question is:

- can these validated issues be fixed safely?
- which layer owns this problem?
- how do we change the smallest possible thing and prove it worked?

This skill is for:

- minimal safe remediation
- Supabase MCP/plugin-first project-side changes
- repo-side compatibility changes
- before/after validation
- residual-risk and rollback notes

Do not use it when findings are still vague or unconfirmed.

## Standard App-Scanning Sequence

### Phase 0: Scope and safety

Before deep testing, confirm:

- target URL
- environments in scope
- auth states or roles available
- whether state-changing actions are allowed
- whether the goal is broad recon, suspected issue validation, or full remediation

Pause when safety or scope is unclear.

### Phase 1: Tool and context bootstrap

When the app is browser-accessible, start with browser tooling.

Bring in additional resources based on what the task needs:

- **Browser tooling** for navigation, screenshots, network inspection, and visible state
- **Repo access** for implementation context, recent changes, and code ownership
- **Docs/context MCP servers** for current APIs and integration references
- **GitHub tooling** for PRs, issue context, and remote repository state
- **Supabase MCP/plugin** when auth, schema, RLS, storage, functions, or project settings may be involved

Use plugins and MCPs to reduce guessing, not to replace reasoning.

### Phase 2: Discovery with `generic-app-vulnerability-scan`

Start from the app's real surfaces:

- routes and pages
- forms and state transitions
- anonymous vs authenticated flows
- object identifiers and visible data relationships
- storage and sharing paths
- callbacks, integrations, and background actions

Then identify trust assumptions:

- what is enforced only in the UI?
- what data ownership rule is implied?
- what state transition depends on client trust?
- what backend behavior differs from what the UI suggests?

Turn these into hypotheses, validate them carefully, and document every meaningful result.

### Phase 3: Use parallel work only after first-wave mapping

Parallel work is useful only after the baseline surface map and first-wave hypotheses exist.

Good parallel splits:

- identity and session flows
- data access and object handling
- storage and sharing behavior
- third-party integrations, callbacks, and admin paths

Use parallel work when tracks are independent. Do not parallelize overlapping edits or duplicate testing without a synthesis plan.

## How To Use Plugins, MCP Servers, And CLI Tools Effectively

### Skills

Skills define the workflow and guardrails. Use them to control sequence and output quality.

### MCP servers

Use MCP servers when the agent needs live state or grounded external context.

High-value MCP use cases:

- current documentation lookup
- repository or PR context
- browser automation and visible-state testing
- Supabase schema, policy, storage, log, and config inspection

### Plugins

Use plugins when a packaged integration gives faster or safer access than custom setup.

Good plugin use cases:

- GitHub integration for repo or PR context
- Supabase integration for project-side operations
- Vercel or deployment integrations for runtime or preview context
- design/docs integrations where UI or product context matters

### CLI tools

Use CLI tools when the workflow needs direct execution, scripting, or parallel task launching.

Useful categories:

- `git` and `gh` for repository state and PR context
- package-manager scripts for app startup, tests, lint, and builds
- `supabase` CLI when local project workflows or migrations are relevant
- `docker` and `docker compose` for reproducible local environments and service logs
- `cursor-agent -p` for independent parallel subtasks when the tracks are clearly separated

## Parallelism Policy

Use the lightest form of parallelism that fits the task:

- **Single session** for tightly coupled, sequential work
- **Subagents** for focused helpers that return results to the main session
- **Agent teams** when workers need direct coordination, shared tasks, or cross-layer collaboration
- **`cursor-agent -p`** when launching separate, scriptable, read-mostly subtasks from the CLI is the best fit

The primary agent remains responsible for:

- deduplication
- synthesis
- scope control
- final conclusions
- deciding what actually counts as a confirmed finding

## Findings To Backlog Method

Once discovery is complete:

1. normalize the findings
2. separate evidence from interpretation
3. group findings by shared root cause
4. assign the primary owner or control plane
5. prioritize by exploitability, impact, and regression risk
6. define how each item will be validated and rolled back

Use `generic-findings-to-remediation-backlog` for this stage.

## Remediation Method

When findings are validated:

1. re-confirm the finding
2. map the issue to the correct owner or control plane
3. design the minimal remediation
4. prefer Supabase MCP/plugin for Supabase-managed state
5. make only the repo-side changes needed to support the fix
6. retest the original proof path
7. run a focused regression sweep

Use `generic-supabase-remediation` for this stage.

## Non-Negotiable Agent Behaviors

- do not claim a vulnerability without evidence
- do not claim a fix without re-validation
- do not confuse UI enforcement with backend enforcement
- do not use plugin or MCP access as an excuse to skip root-cause analysis
- do not let parallel workers produce independent final reports without synthesis
- do not let remediation drift into broad refactoring

## Quick Skill Chooser

If the question is "What is wrong?", use `generic-app-vulnerability-scan`.

If the question is "What should we fix first?", use `generic-findings-to-remediation-backlog`.

If the question is "Can you fix these validated issues?", use `generic-supabase-remediation`.
