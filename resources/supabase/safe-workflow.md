# Safe Supabase Workflow

Use this guide when your AI-assisted workflow needs a real backend and you want to keep schema, auth, and security decisions reviewable.

## When To Use Supabase

Supabase is a strong fit when you need:

- a relational database with clear ownership rules
- email or social authentication
- row-level security
- file storage
- Edge Functions for privileged or secret-backed logic
- logs and diagnostics that help explain failures

## Safe Setup Defaults

Before connecting AI tools to a Supabase project:

1. Use a development or staging project, not production.
2. Scope access to the smallest useful surface area.
3. Prefer read-only inspection when you are still discovering the current state.
4. Review generated SQL and policies before applying them.
5. Keep secrets in Edge Functions or a secret manager, not in client code.

## Recommended Workflow

1. Inspect the current project state before proposing schema changes.
2. Design the smallest schema that supports the feature.
3. Review table names, column types, keys, uniqueness, indexes, and timestamps.
4. Add authentication flows that match the product's real user roles.
5. Treat RLS as part of the feature, not cleanup work.
6. Generate or refresh types after schema changes.
7. Test the real user flow end to end.
8. Use logs and advisors when behavior does not match expectations.

## Connect Supabase To A Code-Owned Workflow

Once the project is in GitHub and running locally, make sure you can verify the backend from code as well as from the dashboard.

That usually means:

- storing the project URL and anon key in environment variables
- verifying the app points at the intended Supabase project
- confirming the local app can sign in, read data, and write data as expected
- checking whether failures come from auth, RLS, schema shape, or missing environment variables

Read `../developer-workflows/github-and-local-dev.md` for the repository and local-development side of that workflow.

## Common Mistakes

- using production data during experimentation
- asking the model to change the database before inspecting it
- treating RLS as optional
- placing secrets in frontend code
- assuming a successful write means the read policy is also correct
- debugging only in the UI when the real issue is schema or policy related
