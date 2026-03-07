# High-Leverage LLM Skills

These are the skills worth teaching in the workshop regardless of which model or IDE people use.

The goal is not "make the AI write more code."
The goal is "make the AI guess less, verify more, and hand off cleaner work."

## 1. Clarify Before Building

What good looks like:

- the model states assumptions
- it asks focused follow-up questions when requirements are incomplete
- it avoids rushing into code when the product shape is still fuzzy

Why this matters:

- most bad AI output starts with a bad assumption, not bad syntax

Prompt pattern:

```text
Before you generate anything, list your assumptions and ask the minimum set of clarifying questions needed to avoid building the wrong thing.
```

## 2. Separate UI, Data, Auth, And Backend Concerns

What good looks like:

- the model distinguishes screen layout from data model changes
- auth is handled separately from visual design
- backend logic and secrets stay out of the client

Why this matters:

- Lovable is very good at moving fast, but fast can become tangled if UI and backend requirements are mixed into one vague request

Prompt pattern:

```text
Break this request into four parts: UI, data model, auth, and backend logic. Tell me what belongs in each layer before proposing changes.
```

## 3. Prompt By Component, Not By Entire App

What good looks like:

- hero, form, dashboard card, and table are built as separate steps
- refinement happens on one section at a time
- the model does not rewrite the whole app to fix one small problem

Why this matters:

- smaller prompts produce better control and fewer accidental regressions

Prompt pattern:

```text
Work one component at a time. Start with the signup flow only. Do not redesign the rest of the app unless I ask.
```

## 4. Generate Schema And Security Together

What good looks like:

- the model proposes tables, relationships, constraints, and indexes
- it also proposes RLS policies and explains who can read or write what
- it distinguishes developer convenience from production safety

Why this matters:

- a correct schema without security is not actually correct

Prompt pattern:

```text
Design the schema for this feature, then include the RLS policies, indexes, and a short explanation of the access model.
```

## 5. Ask For All User States Explicitly

What good looks like:

- loading state
- empty state
- success state
- error state
- unauthorized state when auth is involved

Why this matters:

- AI-generated UI often looks polished in the happy path and falls apart everywhere else

Prompt pattern:

```text
For every screen in this feature, include loading, empty, error, success, and unauthorized states where relevant.
```

## 6. Keep Secrets And Sensitive Logic Server-Side

What good looks like:

- API keys never appear in client code
- third-party calls that require secrets go through Edge Functions or another backend
- the model explains where secrets should live

Why this matters:

- this is one of the fastest ways for an LLM-generated app to become unsafe

Prompt pattern:

```text
If this feature needs secrets or privileged access, put that logic in a server-side function and explain what must never run in the browser.
```

## 7. Verify With Tools, Not Trust

What good looks like:

- the model tests flows in a browser
- it inspects the actual database with MCP instead of assuming schema details
- it uses logs or advisors when behavior is unclear

Why this matters:

- confident guesses are still guesses

Prompt pattern:

```text
Do not assume the backend is correct. Use available tools to inspect the database, test the flow, and report what is actually true.
```

## 8. Handoff Cleanly

What good looks like:

- the model summarizes what changed
- it calls out risks and things to verify
- it leaves the human with a clear next step instead of a giant wall of code

Why this matters:

- workshop participants need patterns they can repeat after the demo

Prompt pattern:

```text
When you finish, summarize the change, list the files or systems touched, and give me a short verification checklist.
```

## Reusable Instruction Block

This works well as a persistent instruction block for many tasks:

```text
Before making changes:
- list assumptions
- ask clarifying questions if requirements are incomplete
- separate UI, data, auth, and backend concerns
- include loading, empty, error, success, and unauthorized states where relevant
- never put secrets in client code
- propose RLS policies for any new table
- verify with tools when available instead of guessing
- finish with a short summary and a verification checklist
```

## The Core Teaching Point

The highest-value skill is not prompting the model to be more creative.
It is prompting the model to be more honest about what it does and does not know.
