# Lovable And Supabase Workflow

This is a practical workshop flow for moving from idea to a testable app without letting the model guess too much.

## Recommended Demo Sequence

### 1. Define The Product Before Prompting

Capture four things first:

- who the user is
- the main action they should take
- the data that needs to exist
- the visual tone of the product

Good starter prompt:

```text
I am building a [product] for [user].
The main thing they need to do is [action].
The app needs to store [data].
Use a [visual style] direction.
Ask me clarifying questions before generating anything.
```

### 2. Build The Smallest Useful UI First

Start with:

- one landing page or dashboard shell
- one core flow
- one CTA

Avoid:

- full multi-page product generation on the first prompt
- admin dashboards, billing, notifications, and analytics all at once

### 3. Connect Supabase Early

According to Lovable's docs, the Supabase integration handles:

- PostgreSQL database
- authentication
- file storage
- realtime features
- Edge Functions

In the demo, connect Supabase as soon as the core flow is clear. That way UI and data can evolve together.

### 4. Add Authentication

Good first auth ask:

```text
Connect this project to Supabase and add email/password authentication with clear logged-out, logged-in, and auth error states.
```

Useful workshop note:

- for easier demos, disable email confirmation in the Supabase dashboard during development

### 5. Add The First Real Data Feature

Use a single feature that proves the stack works end to end.

Examples:

- feedback form
- task list
- content submission flow
- user profile editor

Ask Lovable to:

- generate the UI
- propose the SQL
- explain the schema in plain English

Then review the SQL before running it in Supabase.

### 6. Review And Run The SQL In Supabase

Do not skip this step in the workshop.

This is where people learn that:

- LLMs can accelerate schema design
- humans still need to validate table shape, constraints, and naming
- fast generation is not the same as safe generation

What to review:

- table names
- column names and types
- nullability
- unique constraints
- foreign keys
- timestamps

### 7. Add RLS Before Calling The Feature "Done"

Prompt Lovable for policies, but always verify them in Supabase.

Good prompt:

```text
Generate RLS policies so authenticated users can only read and write their own records for this feature. Explain the policy logic in plain English.
```

### 8. Add Storage Or Edge Functions Only If The Demo Needs Them

Use storage if the app needs uploads.
Use Edge Functions if the app needs:

- secrets
- third-party APIs
- server-side logic
- scheduled or protected behavior

This keeps the workshop focused and avoids creating accidental complexity.

### 9. Validate The App Like A Real User

Test:

- sign up
- sign in
- submit data
- reload and confirm persistence
- hit an error path on purpose
- verify access restrictions

This is the moment to use browser automation and Supabase logs if something fails.

### 10. End With A Handoff Mindset

Before you finish the workshop, ask the model to summarize:

- what flows exist
- what tables exist
- what policies exist
- what still needs developer review

That final step teaches attendees how to move from AI-assisted speed into maintainable ownership.

## Anti-Patterns To Call Out Live

- prompting for the whole app in one giant request
- accepting SQL without reading it
- skipping RLS because "it is just a demo"
- placing secrets in client-side code
- trusting the UI without testing the real flow
- treating a nice screenshot as proof that the product works

## A Good Mental Model

Use Lovable to compress the distance from idea to interface.
Use Supabase to make the interface real.
Use MCP and testing tools to keep the model honest.
