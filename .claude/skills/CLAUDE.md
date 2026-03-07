# Claude Skills Overview

This folder currently contains three security-focused workflow skills. They are meant to be
used in sequence: scan first, turn findings into a backlog second, and remediate third.

## 1. `generic-app-vulnerability-scan`

Use this skill when you need to audit a browser-accessible application for potential
security issues.

What it does:

- runs a browser-first assessment instead of relying on a fixed vulnerability checklist
- maps exposed surfaces, trust boundaries, and risky workflows
- validates hypotheses carefully and documents findings with evidence
- keeps a live HTML dashboard of findings, blocked paths, and next steps

Best time to use it:

- at the start of a security review
- when you want to explore a Lovable or Supabase app generically
- when you need structured recon before proposing fixes

Primary outcome:

- a documented set of confirmed findings, non-findings, and evidence-backed observations

## 2. `generic-findings-to-remediation-backlog`

Use this skill after a scan or audit has produced raw findings and you need to turn them into
work that can actually be executed.

What it does:

- normalizes noisy findings into a consistent format
- groups duplicate issues by shared root cause
- identifies the owning control plane for each fix
- prioritizes work by exploitability, impact, and regression risk
- produces a remediation-ready backlog with validation and rollback expectations

Best time to use it:

- after an audit is complete
- when findings are too noisy to hand directly to an engineer or agent
- when you need a clear action plan before implementation

Primary outcome:

- a prioritized remediation backlog that is ready for follow-on fixing work

## 3. `generic-supabase-remediation`

Use this skill when findings are validated and you are ready to make safe fixes in a
Supabase-backed application.

What it does:

- maps each finding to the correct owning surface or control plane
- prefers Supabase MCP/plugin access for project-side fixes when available
- applies the smallest effective code or config change
- validates the original proof path after the fix
- records residual risk, regressions checked, and rollback notes

Best time to use it:

- after findings have been confirmed
- when you have enough access to change the repo and, if needed, the Supabase project
- when the goal is remediation rather than discovery or triage

Primary outcome:

- validated security fixes with clear before/after evidence

## Recommended Flow

1. Start with `generic-app-vulnerability-scan` to discover and validate issues.
2. Use `generic-findings-to-remediation-backlog` to turn those issues into an actionable plan.
3. Use `generic-supabase-remediation` to implement the smallest safe fixes and verify them.

## Quick Skill Chooser

If the question is "What is wrong?", use `generic-app-vulnerability-scan`.

If the question is "What should we fix first?", use
`generic-findings-to-remediation-backlog`.

If the question is "Can you fix these validated issues?", use
`generic-supabase-remediation`.
