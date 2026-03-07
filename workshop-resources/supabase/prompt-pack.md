# Supabase Prompt Pack

These prompts are designed to make LLM output more useful and less reckless when working with Supabase.

## Prompt 1: Design A Schema

```text
Design a Supabase schema for [product or feature].

Users need to:
- [action 1]
- [action 2]
- [action 3]

Data we need to store:
- [entity 1]
- [entity 2]
- [entity 3]

Please provide:
- table definitions
- relationships
- indexes
- unique constraints
- a short explanation of tradeoffs or assumptions
```

## Prompt 2: Add RLS Policies

```text
Create RLS policies for these tables: [table names].

Rules:
- authenticated users can read only their own records
- authenticated users can create their own records
- users can update only records they own
- no public writes

Please explain the policy logic in plain English and list what I should test afterwards.
```

## Prompt 3: Review A Migration Before Running It

```text
Review this SQL migration before I run it.

Check for:
- naming problems
- missing foreign keys
- bad nullability choices
- missing indexes
- missing uniqueness constraints
- anything that will make RLS harder later

Then suggest the smallest safe improvements.
```

## Prompt 4: Decide What Belongs In An Edge Function

```text
I want to build [feature].

It involves:
- [third-party API]
- [secret or privileged operation]
- [client action]

Tell me which parts should stay in the client and which parts should move to a Supabase Edge Function. Explain why.
```

## Prompt 5: Debug A Broken Policy Or Auth Flow

```text
This Supabase-backed flow is failing.

Action:
[what the user does]

Expected:
[expected result]

Actual:
[actual result]

Please reason through the likely causes across:
- auth
- RLS
- schema
- client query logic

Tell me what to inspect first and what evidence would confirm each theory.
```

## Prompt 6: Add Realtime Safely

```text
I want realtime updates for [feature].

Current data model:
[short schema summary]

Please explain:
- what realtime subscriptions should listen to
- what UI states I need
- what security concerns I should check
- what would make this feature noisy or expensive
```

## Prompt 7: Prepare For Frontend Integration

```text
Based on this Supabase schema, generate the frontend integration checklist.

Include:
- the queries or mutations the UI will likely need
- what TypeScript types should be generated
- empty and error states the UI should handle
- where auth or policy failures are likely to surface
```

## Prompt 8: Audit The Current Setup

```text
Audit this Supabase project for workshop readiness.

Check for:
- missing RLS
- suspiciously broad access
- schema naming inconsistencies
- missing indexes
- unclear table ownership patterns
- anything that will confuse an LLM or a beginner developer

Return the highest-risk issues first.
```

## Teaching Note

The best Supabase prompts do not ask the model to "make the backend."
They ask the model to expose its assumptions about schema, access, and responsibility.
