# Skills

This folder contains maintainer-facing workflow skills for security-oriented AI work, especially around browser-accessible Lovable and Supabase applications.

These are not general-purpose student reference docs. They are operational playbooks intended to help an agent or maintainer move through a security workflow in a consistent order.

## What Is In This Folder

- `CLAUDE.md` for the short overview of the current skill set and the recommended sequence
- `generic-app-vulnerability-scan/SKILL.md` for browser-first security discovery and evidence gathering
- `generic-findings-to-remediation-backlog/SKILL.md` for turning raw findings into a prioritized remediation backlog
- `generic-supabase-remediation/SKILL.md` for implementing and validating minimal safe fixes in Supabase-backed applications

## Recommended Usage Flow

These skills are meant to be used in sequence:

1. Start with `generic-app-vulnerability-scan` to discover and validate issues.
2. Use `generic-findings-to-remediation-backlog` to normalize and prioritize the findings.
3. Use `generic-supabase-remediation` to implement the smallest safe fixes and verify them.

## Quick Skill Chooser

Use `generic-app-vulnerability-scan` when the question is:

- what is exposed in this app?
- what looks risky?
- what can we validate with browser-first testing?

Use `generic-findings-to-remediation-backlog` when the question is:

- what should we fix first?
- how do we turn noisy findings into an actionable plan?
- which issues share the same root cause?

Use `generic-supabase-remediation` when the question is:

- can we safely fix these validated issues?
- which control plane owns this finding?
- how do we verify the fix without breaking the app?

## Actual Focus Of These Skills

### `generic-app-vulnerability-scan`

Best for:

- browser-first recon
- trust-boundary mapping
- hypothesis-driven validation
- evidence-backed findings

Not for:

- immediate remediation
- generic checklist-only auditing

### `generic-findings-to-remediation-backlog`

Best for:

- deduplicating findings
- grouping by root cause
- assigning the right owner or control plane
- producing remediation-ready work items

Not for:

- re-running a full audit
- making code or project changes directly

### `generic-supabase-remediation`

Best for:

- safe follow-on remediation
- Supabase MCP or plugin-first fixes
- minimal code and config changes
- end-to-end validation after fixes

Not for:

- broad discovery
- vague findings that still need confirmation

## Relationship To The Repo

- `resources/` contains the student-facing documentation library.
- `.claude/skills/` contains maintainer-facing skills and workflow playbooks that help maintain, audit, or improve the materials and related projects.

## Adding New Skills

Add a new skill only when it captures a repeatable workflow that is not already covered by the current set.

A good new skill should:

- have a clear trigger
- produce a clear output
- fit a distinct phase of work
- avoid overlapping too heavily with an existing skill

If a contribution is primarily explanatory, it probably belongs in `resources/` instead of this folder.
