# Lovable Workflow

Use this guide when you want better output from Lovable without letting the tool guess too much.

## Before You Start

Before starting a serious build:

1. Define the user, main action, and core data model.
2. Decide what the first useful screen or flow should be.
3. Prepare any external context you want the model to use, such as product notes, tickets, screenshots, or docs.
4. Connect Supabase early if the app needs auth, persistence, storage, or server-side logic.
5. Make sure you have a way to test the generated result in a real browser.

## Recommended Workflow

1. Ask Lovable to clarify requirements before generating.
2. Build the smallest useful shell first.
3. Add one real flow with one clear success state.
4. Connect data and authentication as soon as the flow is stable.
5. Review generated SQL, policies, and integration details before accepting them.
6. Test the real flow end to end.
7. Capture a handoff summary before moving into deeper code work.

## Common Mistakes

- asking for the full product in one giant prompt
- accepting generated SQL without reading it
- skipping auth and RLS review because the UI looks correct
- asking for broad redesigns instead of narrow edits
- assuming a nice screenshot means the app works

## What Good Iteration Looks Like

Good Lovable usage is narrow and deliberate:

- one screen or flow at a time
- explicit instructions about what should not change
- real testing between iterations
- handoff into code once the UI direction is clear
