---
name: generic-supabase-remediation
description: >
  Generic remediation workflow for validated findings in Supabase-backed web applications,
  especially Lovable + Supabase projects. Instructs an agent to ingest findings, map each
  issue to the correct control plane, use the Supabase MCP server or plugin as the primary
  interface for project-side fixes, apply minimal code/config changes where needed, and
  validate that the fix closes the issue without breaking the product. Use when asked to:
  (1) fix vulnerabilities found during an audit, (2) harden a Supabase app generically,
  (3) remediate findings in a Lovable/Supabase project, or (4) turn a findings report into
  safe, validated changes.
---

# Generic Supabase Remediation

Take an existing set of validated or likely-valid findings and turn them into safe,
minimal, well-validated fixes. This skill is intentionally generic: do not assume a fixed
set of Supabase weaknesses, and do not jump straight to canned hardening steps. Start from
the findings, identify the control plane that owns each problem, fix it in the right place,
and verify that the remediation actually changes the observed behavior.

## Operating Principles

- **Finding-driven, not template-driven:** Remediate what was actually observed, not what a
  checklist says is usually wrong.
- **Supabase MCP/plugin first:** When a finding touches Supabase-managed state, prefer the
  Supabase MCP server or plugin for inspection and mutation before reaching for ad hoc SQL,
  manual dashboard clicks, or repo-only guesses.
- **Smallest effective change:** Fix the underlying trust issue with the narrowest change
  that reliably closes the gap.
- **Preserve intended behavior:** Every fix must be checked for functional regressions,
  especially in auth flows, role transitions, data access, storage access, and edge
  function behavior.
- **Validate with the same evidence path:** Retest the exact workflow that produced the
  finding. A remediation is not complete until the original proof no longer works or now
  fails safely.
- **Document residual risk:** If a fix reduces but does not fully eliminate a risk, say so
  explicitly.

## Required Inputs

Collect or confirm these before making changes:

- **FINDINGS_SOURCE** - the audit report, dashboard, issue list, or raw notes containing the
  findings to fix
- **TARGET_URL** - the running app URL used for validation
- **REPO_PATH** - the application repository
- **SUPABASE_PROJECT_ACCESS** - MCP server or plugin access to the target project
- **ENVIRONMENT_SCOPE** - which environments are in scope (`dev`, `staging`, `prod`)
- **CHANGE_BUDGET** - whether the goal is quick mitigation, durable remediation, or a full
  hardening pass
- **TEST_ACCESS** - any test accounts, role variants, OTP help, or seeded data available
- **ROLLBACK_EXPECTATION** - whether changes must be reversible via migration or commit

If the findings are vague, stale, or unvalidated, first re-confirm them before changing
production state.

## What Counts as the "Owning Surface"

Each finding should be mapped to one primary owner. Common owners include:

- **Auth configuration** - identity rules, redirect behavior, signup/verification settings,
  session behavior
- **Database control plane** - schema exposure, grants, row-level policies, SQL functions,
  views, triggers
- **Storage control plane** - bucket configuration, object policies, public/private access,
  signed URL behavior
- **Edge/function control plane** - function auth requirements, request validation, secrets
  usage, external service boundaries
- **Frontend/application code** - UI-only enforcement, unsafe client trust, exposed config,
  weak validation, misuse of backend APIs
- **Deployment/runtime config** - environment variables, domain allowlists, origins,
  callback URLs, integration wiring

Do not start fixing until each finding has an owner.

## Finding Intake and Normalization

Convert each finding into this structure:

```text
ID:
Title:
Observed behavior:
Evidence:
Affected surface:
Owning control plane:
Likely root cause:
Desired safe behavior:
Validation path:
Severity / priority:
```

If multiple findings share the same root cause, group them before making changes. Fixing the
root cause once is better than layering multiple superficial mitigations.

## Supabase MCP / Plugin First Rule

When the Supabase MCP server or plugin is available, use it as the primary interface for
project-side operations such as:

- reading and updating auth settings
- inspecting schema objects, policies, grants, and functions
- applying or generating migrations
- reviewing storage buckets and storage policies
- inspecting edge functions and their configuration
- checking project-level integration settings relevant to the finding

Use repo edits for:

- frontend behavior and client-side validation
- server application code outside Supabase-managed resources
- tests, fixtures, and documentation
- app-side changes required to stay compatible with a Supabase-side fix

If the MCP/plugin is unavailable or lacks required capabilities:

1. state exactly what cannot be safely fixed through the integration
2. implement code-side remediations that are still in scope
3. prepare the missing Supabase changes as explicit migration/config work items
4. do not pretend the issue is fully fixed if a project-side change is still required

## Remediation Workflow

### Phase 1: Reproduce and confirm the finding

Before changing anything:

- rerun the exact proof or the safest equivalent proof
- confirm the behavior still exists in the target environment
- capture the current result as "before" evidence
- note whether the issue is deterministic, flaky, stateful, or role-dependent

Goal: avoid shipping a fix for a problem that already changed or was misinterpreted.

### Phase 2: Root-cause the control failure

Ask:

- what trust assumption failed?
- which layer should have enforced the restriction or validation?
- is the current behavior caused by project configuration, permissions, code, or workflow
  design?
- can the finding be closed best by narrowing access, validating input, reducing exposure,
  or changing state transitions?

Do not patch the symptom if the trust boundary is wrong deeper in the stack.

### Phase 3: Design the minimal remediation

For each finding, write a short remediation plan:

```text
Finding ID:
Root cause:
Primary owner:
Planned change:
Why this is the minimal effective fix:
Possible regression risk:
How success will be validated:
Rollback path:
```

Prefer:

- narrowing permission over adding fragile client checks
- enforcing rules server-side over relying on the UI
- reducing surface area over documenting risky behavior
- centralizing a control once over duplicating it in multiple places

### Phase 4: Apply Supabase-side changes through MCP/plugin

Use the Supabase MCP server or plugin first for changes owned by Supabase.

Typical generic actions include:

- tightening an auth or callback rule
- narrowing database access through policy, grant, or function changes
- reducing storage exposure or changing bucket/object policy behavior
- requiring stronger checks for functions or integrations
- removing or restricting an exposed project surface

When making a Supabase-side change:

- inspect current state first
- record the current value or definition
- make one logical change at a time
- keep the change reversible
- prefer migration-backed changes when appropriate

### Phase 5: Apply accompanying repo changes

Many durable fixes require application updates alongside Supabase changes.

Examples of repo-side responsibilities:

- remove client assumptions that no longer hold
- handle newly denied requests gracefully
- update form flows to match hardened auth behavior
- stop exposing internal identifiers or config that are no longer needed
- add or update tests for the fixed behavior
- document required environment/config expectations

Only change files that are directly relevant to the remediation.

### Phase 6: Validate the fix end-to-end

Retest using the original attack path or proof sequence.

Validation should answer:

- does the original finding still reproduce?
- if blocked, is it blocked by the intended control and with a safe response?
- does the legitimate user flow still work?
- does the fix hold across anonymous, authenticated, and role-variant states where relevant?

Use:

- browser-based validation for user-visible behavior
- network inspection for request/response changes
- targeted API or MCP checks for backend state
- automated tests when the repository supports them

Record both **before** and **after** evidence.

### Phase 7: Run a focused regression sweep

After each fix, check adjacent behaviors that are likely to break.

Examples of adjacent checks:

- signup, login, logout, password reset, invite, and callback flows
- pages that depended on a newly restricted query or function
- uploads/downloads if storage behavior changed
- admin screens or automation paths if role checks changed
- integrations or webhooks if callback/origin rules changed

Keep the sweep focused. Do not turn remediation into an unrelated refactor.

### Phase 8: Close the loop on the findings set

For each finding, assign one final status:

- `fixed` - original proof no longer works and intended functionality still works
- `partially fixed` - some exposure remains or validation was incomplete
- `mitigated` - risk reduced, but the full durable fix still requires more work
- `not fixed` - no effective remediation landed
- `invalid / stale` - finding no longer reproduced

Update the findings source or output report with the final disposition.

## Optional Parallelization Using `cursor-agent`

After root-cause mapping is complete, independent findings can be researched or implemented
in parallel. Use this only when the changes do not overlap heavily.

Good candidates for parallel work:

- one agent on auth-owned findings
- one agent on database/storage-owned findings
- one agent on frontend compatibility and regression tests

Example pattern:

```bash
cursor-agent -p "Use the findings list and repository context to design and implement fixes for auth-owned findings. Prefer the Supabase MCP/plugin for project-side inspection and changes. Return: findings handled, changes made, validation run, residual risks." > /tmp/auth-fixes.txt &
cursor-agent -p "Use the findings list and repository context to design and implement fixes for database and storage owned findings. Prefer the Supabase MCP/plugin for project-side inspection and changes. Return: findings handled, changes made, validation run, residual risks." > /tmp/data-fixes.txt &
cursor-agent -p "Update application code, tests, and regression coverage needed to support the remediations already planned. Return: files changed, regressions checked, open compatibility concerns." > /tmp/app-fixes.txt &
wait
```

The primary agent must still:

- deduplicate overlapping edits
- keep one coherent remediation strategy
- ensure no agent claims a fix without validation

## Documentation Standard Per Finding

For each remediated finding, record:

```text
ID:
Title:
Owner:
Root cause:
Change applied:
Where changed:
Why this fixes the issue:
Validation performed:
Result:
Residual risk:
Rollback notes:
```

Also document:

- findings intentionally deferred
- findings blocked by missing access
- findings that need product or UX decisions before a safe fix exists

## When to Pause and Ask the User

Pause if:

- the MCP/plugin is not available but the fix requires Supabase project changes
- a fix would change production auth, callback, storage, or data-access behavior without a
  safe validation path
- the minimal fix is unclear and there are multiple product-impacting options
- the finding appears to originate from business logic rather than a clear technical control
- the change could lock out real users or break live integrations

## Final Output

Finish with a remediation report that includes:

- findings intake summary
- which issues were grouped by root cause
- Supabase-side changes made through MCP/plugin
- repo-side changes made in code or config
- validation results for each finding
- regressions checked
- residual risks and deferred work
- rollback notes

The final report should describe what is now safer, what remains open, and exactly how that
conclusion was validated.
