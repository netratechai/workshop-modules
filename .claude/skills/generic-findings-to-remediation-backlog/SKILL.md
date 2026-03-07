---
name: generic-findings-to-remediation-backlog
description: >
  Generic workflow for transforming security findings into a prioritized remediation backlog
  for Supabase-backed web applications, especially Lovable + Supabase projects. Instructs an
  agent to normalize findings, group shared root causes, identify owning control planes,
  define validation and rollback expectations, and produce a remediation-ready backlog that
  can be executed by a follow-on fixing workflow. Use when asked to: (1) turn an audit report
  into an action plan, (2) triage findings for remediation, (3) prioritize security fixes for
  a Lovable/Supabase app, or (4) convert scan output into a structured backlog.
---

# Generic Findings to Remediation Backlog

Take raw security findings and convert them into a clean, prioritized remediation backlog.
This skill is the bridge between discovery and fixing. It does not re-run a full audit, and
it does not jump straight into implementation. Instead, it organizes the findings into the
smallest set of actionable work items that can be safely executed by an agent or engineer.

Keep the workflow generic. Do not assume a fixed list of Supabase issues. Start from what
was actually observed, normalize it, group it by root cause and owner, then produce a
backlog that is ready for the remediation skill to act on.

## Operating Principles

- **Findings in, backlog out:** Your main output is a prioritized, implementation-ready queue
  of remediation work.
- **Deduplicate aggressively:** Multiple findings often collapse into one underlying control
  failure. Backlog items should represent fixes, not symptoms.
- **Root cause over surface noise:** Prefer one backlog item that closes a trust boundary
  correctly over many near-duplicate tickets.
- **Implementation neutrality:** Describe what must be fixed and why before prescribing a
  specific technical change.
- **Validation-aware planning:** Every backlog item must include how success will be checked.
- **Safe sequencing:** Order work so high-impact, low-regression mitigations can land first,
  while risky or product-sensitive changes are explicitly flagged.

## Required Inputs

Collect or confirm these before triage:

- **FINDINGS_SOURCE** - audit report, live dashboard export, markdown report, notes, or issue
  list containing the findings
- **TARGET_URL** - the application URL the findings refer to
- **REPO_PATH** - the codebase that owns the application
- **ENVIRONMENT_SCOPE** - which environments the backlog applies to
- **VALIDATION_STATE** - whether findings are confirmed, partially confirmed, or unverified
- **PRODUCT_CONTEXT** - any known business-critical flows that must not break
- **DELIVERY_MODE** - whether the output is for quick mitigation, full remediation, or
  roadmap planning

If a finding is too vague to assign an owner or validation path, mark it as needing
clarification instead of pretending it is ready for implementation.

## What This Skill Produces

Generate a backlog artifact, typically at:

- `findings/REMEDIATION-BACKLOG.md`

Optionally also generate a machine-friendly companion file if useful:

- `findings/REMEDIATION-BACKLOG.json`

The backlog should be usable as input to the remediation skill and understandable by a human
reviewer without needing to re-read the full scan transcript.

## Triage Workflow

### Phase 1: Intake and normalize findings

Convert each raw finding into a normalized record:

```text
Finding ID:
Title:
Observed behavior:
Evidence reference:
Current confidence:
Affected surface:
Likely impact:
Original recommendation (if any):
```

Normalization goals:

- remove duplicate wording
- separate evidence from interpretation
- standardize severity/confidence terms
- capture the observed behavior in plain language

### Phase 2: Group by root cause

Before creating backlog items, ask whether several findings point to the same underlying
failure.

Typical grouping dimensions:

- one misconfigured auth or callback rule affecting multiple paths
- one overly broad data-access rule affecting several objects or roles
- one exposed integration pattern affecting multiple functions or endpoints
- one frontend trust assumption affecting several workflows
- one deployment/config issue causing repeated leakage or bypass paths

If one fix is likely to close several findings, create one parent backlog item and link the
findings beneath it.

### Phase 3: Identify the owning control plane

Each backlog item needs one primary owner. Common owners include:

- **Auth configuration**
- **Database control plane**
- **Storage control plane**
- **Edge/function control plane**
- **Frontend/application code**
- **Deployment/runtime config**
- **Product/workflow decision**

Use one primary owner even if the eventual fix spans multiple layers. This keeps execution
clear.

### Phase 4: Assess remediation readiness

Not every finding should become an implementation task immediately. For each candidate item,
decide whether it is:

- `ready` - enough evidence and scope to implement safely
- `needs validation` - requires a short confirmatory retest first
- `needs design decision` - product or UX tradeoffs are unresolved
- `blocked by access` - missing environment, MCP/plugin, or account access
- `deferred` - low value relative to current change budget

Only `ready` items should be treated as implementation-ready.

### Phase 5: Prioritize by exploitability, impact, and change risk

Prioritization must account for both security value and remediation safety.

Use a balanced view:

- **Exploitability** - how easy is the behavior to reproduce or abuse?
- **Impact** - what data, identity, or workflow consequence could result?
- **Exposure** - is it anonymous, authenticated, privileged, internal, or environment-limited?
- **Regression risk** - how likely is the fix to break critical product behavior?
- **Dependency weight** - does this item unblock or simplify several others?

Do not simply sort by severity labels from the original report. A medium-severity root-cause
fix may deserve higher priority than several higher-noise symptom tickets.

### Phase 6: Define execution order

Arrange items into a sensible implementation sequence:

1. low-risk, high-impact mitigations
2. root-cause fixes that collapse multiple findings
3. compatibility updates needed to support those fixes
4. higher-risk behavioral changes requiring product coordination
5. deferred hardening work

Call out dependencies explicitly:

- item B depends on item A
- item C can run in parallel with item D
- item E should wait for product approval

### Phase 7: Add validation and rollback expectations

Each backlog item must include:

- how the original finding will be re-tested
- what adjacent regression checks are required
- what environment the validation must run in
- whether rollback must be supported by migration, commit, or config reversion

This prevents implementation work from landing without a closing proof.

## Backlog Item Template

Use this structure for each remediation backlog item:

```text
Backlog ID:
Title:
Status: ready | needs validation | needs design decision | blocked by access | deferred
Priority: P0 | P1 | P2 | P3
Related findings:
Primary owner:
Affected control plane:
Problem summary:
Root cause hypothesis:
Desired safe behavior:
Suggested remediation direction:
Why this should be one work item:
Dependencies:
Validation plan:
Regression checks:
Rollback expectation:
Notes / open questions:
```

The "Suggested remediation direction" should stay generic enough to allow good engineering
judgment, but concrete enough that the remediation skill can act on it.

## Backlog Sections

Write the final backlog with these sections:

### 1. Executive summary

Include:

- total findings ingested
- total backlog items created
- how many findings were deduplicated or grouped
- how many items are ready now vs blocked or deferred
- major risk themes

### 2. Root-cause groups

Show how the findings were clustered. This is where the human reviewer can see whether the
triage reduced noise effectively.

### 3. Prioritized backlog

List all backlog items in execution order with clear status and dependencies.

### 4. Validation and regression matrix

Summarize, for each backlog item:

- original proof path
- expected post-fix behavior
- adjacent regression checks

### 5. Deferred or unclear items

Do not hide ambiguity. Explicitly list:

- items needing more evidence
- items needing product decisions
- items blocked by missing access or missing Supabase MCP/plugin capabilities

## Relationship to the Remediation Skill

This skill prepares the work. The remediation skill executes it.

A good backlog item should make it obvious for the remediation skill:

- what is being fixed
- where the likely owner is
- whether the Supabase MCP/plugin is probably needed
- how success will be validated
- what product or access constraints exist

Do not claim an item is remediation-ready if those elements are missing.

## Optional Parallelization Using `cursor-agent`

If the findings set is large, you can split triage into parallel tracks after normalization.

Good parallel splits:

- auth + session findings
- data/storage access findings
- frontend/workflow trust findings
- integration/runtime config findings

Example pattern:

```bash
cursor-agent -p "Normalize and group auth/session-related findings into backlog candidates. Return: grouped findings, root causes, suggested owners, priorities, and validation plans." > /tmp/auth-backlog.txt &
cursor-agent -p "Normalize and group data/storage-related findings into backlog candidates. Return: grouped findings, root causes, suggested owners, priorities, and validation plans." > /tmp/data-backlog.txt &
cursor-agent -p "Normalize and group frontend/workflow/integration findings into backlog candidates. Return: grouped findings, root causes, suggested owners, priorities, and validation plans." > /tmp/app-backlog.txt &
wait
```

The primary agent must still:

- merge duplicates across tracks
- enforce one consistent priority scheme
- ensure backlog items are fix-oriented rather than finding-oriented

## When to Pause and Ask the User

Pause if:

- the findings are too incomplete to assign owners or validation plans
- multiple remediation strategies exist with materially different product impact
- a backlog item would require a business or UX decision, not just an engineering choice
- the item likely requires Supabase project access that is not available
- a claimed high-severity finding appears stale or insufficiently validated

## Final Output Standard

The finished backlog should let another agent move directly into implementation with minimal
re-interpretation.

A good final result will make clear:

- which findings were merged
- which root causes matter most
- what should be fixed first
- what validation closes each item
- what is still uncertain

Your job is to reduce ambiguity, not to inflate the number of tickets.
