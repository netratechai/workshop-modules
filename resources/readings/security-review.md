# Security Review With Agents

Use this document when you want to understand how agent-driven security review is changing and which patterns are worth adopting in your own workflow.

## Why This Matters

As coding agents speed up software delivery, security review becomes a bigger bottleneck. The most promising security agents are not just generating lists of possible issues. They are building project context, validating findings, and proposing fixes that a human can review.

Useful reference sources:

- [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)
- [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)

## Pattern 1: Context Beats Generic Scanning

Claude Code Security is described as reasoning about code more like a human security researcher, tracing how components interact and how data moves through the application rather than only matching known vulnerability patterns. [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)

Codex Security makes a similar case: it first builds project-specific system context and an editable threat model, then uses that context to search for vulnerabilities and propose patches aligned with system intent. [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)

What to borrow:

- give security review access to architecture and trust-boundary context
- prefer threat-model-aware review over generic pattern matching
- do not evaluate findings without understanding how the system is supposed to work

## Pattern 2: Validation Matters More Than Raw Volume

Anthropic emphasizes that findings go through a multi-stage verification process before reaching analysts, and nothing is applied without human approval. [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)

OpenAI emphasizes automated validation and pressure-testing in sandboxed environments to distinguish signal from noise. It reports that Codex Security cut noise by 84% in one case, reduced over-reported severity by more than 90%, and reduced false positives by more than 50% across repositories during the beta period. [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)

What to borrow:

- verify findings before escalating them
- separate possible issues from validated issues
- prioritize signal-to-noise ratio over the total number of findings

## Pattern 3: Human Review Stays In The Loop

Both systems keep humans in charge of the final decision. Anthropic states that Claude Code Security identifies problems and suggests solutions, but developers always make the call. [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)

Codex Security positions patch suggestions as reviewable fixes rather than autonomous changes, with findings filtered so teams can focus on what matters most. [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)

What to borrow:

- never auto-merge security patches from an agent
- require review for both the finding and the proposed remediation
- ask for confidence and severity, not just issue descriptions

## Pattern 4: Security Review Should Fit The Development Workflow

Anthropic is positioning Claude Code Security inside existing coding workflows so teams can investigate findings and iterate on fixes where they already work. [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)

OpenAI reports that Codex Security scanned more than 1.2 million commits across external repositories in its beta cohort and surfaced 792 critical findings plus 10,561 high-severity findings, with critical issues appearing in under 0.1% of scanned commits. [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)

What to borrow:

- run security review where code changes already happen
- tie findings to diffs, repositories, and project context
- use severity and confidence to help teams triage faster

## What Students Can Apply Right Now

Even without access to these exact products, the workflow patterns are useful today:

- ask agents to reason about data flow, auth boundaries, and trust assumptions
- require the agent to explain why an issue matters in your system
- ask for proposed fixes plus possible regressions
- use a second pass to challenge the first pass and filter false positives
- review the patch manually before applying it

## Good Questions To Ask A Security-Oriented Agent

- What is the trust boundary involved in this flow?
- Could this issue lead to broken access control, privilege escalation, or data exposure?
- What evidence would disprove this finding?
- What is the smallest safe patch?
- What tests should we run after applying the fix?

## Common Mistakes

- treating any flagged issue as equally important
- letting the agent invent severity without justification
- skipping the validation pass
- accepting a patch without checking for regressions
- using security review without giving the agent enough system context

## Sources

- [Making frontier cybersecurity capabilities available to defenders](https://www.anthropic.com/news/claude-code-security)
- [Codex Security: now in research preview](https://openai.com/index/codex-security-now-in-research-preview/)
