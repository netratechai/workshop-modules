# Lovable Prompt Pack

Official docs:

- [Lovable prompting guide](https://docs.lovable.dev/prompting)
- [Lovable Supabase integration](https://docs.lovable.dev/integrations/supabase)

These prompts are designed for a workshop setting.
They push Lovable toward clarity, real content, and smaller iteration loops.

## Prompt 1: Start With Clarifying Questions

Use this before any serious build:

```text
I want to build [product name].

Primary user:
[describe the user]

Main action:
[what the user should accomplish]

Visual direction:
[for example: premium and sleek, calm and elegant, bold and modern]

Before generating anything, ask me any questions you need in order to fully understand the product, user flow, and constraints.
```

Why it works:

- aligns with Lovable's own recommendation to let it ask questions first
- reduces bad first drafts caused by vague requirements

## Prompt 2: Build The App Shell

Use this to create the first useful screen without over-scoping:

```text
Create the first version of this app as a simple but polished product shell.

Requirements:
- responsive layout for desktop and mobile
- real copy, not placeholder text
- clear primary CTA
- loading, empty, and error states where relevant
- clean navigation

Build only the landing page and top-level app shell. Do not invent backend features yet.
```

Why it works:

- keeps the first pass focused
- avoids Lovable trying to build the whole product in one go

## Prompt 3: Add Auth With Clear User States

```text
Connect this app to Supabase and add authentication.

Requirements:
- email and password sign up and sign in
- a logged-out state
- a logged-in state
- a friendly auth error state
- a simple protected page after login

Explain any Supabase setup steps I need to complete outside Lovable.
```

Why it works:

- forces the auth flow to be treated as a product flow, not just a button
- reminds the model to call out dashboard steps

## Prompt 4: Add A Data-Backed Feature

```text
Add a [feature name] feature.

The feature should let users:
- [action 1]
- [action 2]
- [action 3]

Data I expect to store:
- [field]
- [field]
- [field]

Please:
- propose the UI
- generate the Supabase SQL needed
- explain the table design in plain English
- include loading, empty, success, and error states
- avoid changing unrelated parts of the app
```

Why it works:

- keeps UI and data changes connected but explicit
- makes Lovable show its schema assumptions instead of hiding them

## Prompt 5: Add Security Constraints

```text
Apply security rules for this feature.

I need:
- users to see only their own data
- authenticated users to create new records
- users to update only records they own
- no public write access

Generate the RLS policies and explain anything I should double-check in Supabase.
```

Why it works:

- turns security into a first-class task instead of an afterthought

## Prompt 6: Refine One Component Instead Of Rebuilding Everything

```text
Update only the [component name] section.

Keep:
- the existing layout structure
- the current color palette
- the current copy tone

Change:
- [specific issue 1]
- [specific issue 2]
- [specific issue 3]

Do not redesign the rest of the page.
```

Why it works:

- small edits are much safer than broad "make it better" prompts

## Prompt 7: Debug A Broken Flow

```text
This flow is broken:
[describe what the user does]

What I expected:
[expected result]

What happened instead:
[actual result]

Please:
- identify the likely root cause
- tell me whether the issue is UI, auth, data, or backend logic
- propose the smallest safe fix
- list how I should test the fix afterwards
```

Why it works:

- encourages diagnosis before rewriting
- keeps fixes scoped and testable

## Prompt 8: Prepare A Handoff To Code

```text
I want to hand this project to a developer for further work.

Please summarize:
- the main flows that exist
- the Supabase tables and auth dependencies
- any Edge Functions or secrets involved
- what still feels fragile or incomplete
- the top priority cleanup tasks before production
```

Why it works:

- produces a much cleaner transition from no-code speed to code-level ownership

## Habits That Improve Lovable Output

- use real product copy instead of placeholder text
- ask for one component or flow at a time
- specify visual tone with clear style words
- include mobile behavior explicitly
- ask for states, not just happy-path screens
- tell Lovable what not to change
