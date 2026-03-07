# Docker And Troubleshooting

Use this guide when agents need repeatable local environments, better logs, or stronger evidence before changing code.

## Docker CLI And Runtime Tools

Use Docker when the agent needs:

- a repeatable local environment
- local supporting services
- easier onboarding across different machines
- isolation from host-level dependency issues

High-value commands usually live around:

- `docker`
- `docker compose`
- container logs
- service status
- local service networking

Docker is usually not worth it for the first few minutes of exploration. Bring it in when local setup is inconsistent or when the app depends on multiple services.

Useful references:

- [Docker Docs](https://docs.docker.com)
- [Vercel Docs](https://vercel.com/docs)

## Evidence Sources Agents Should Use

Before changing code, agents should prefer evidence from:

- development server output
- browser automation results
- browser console and network failures
- backend logs
- Supabase logs, policies, and schema state
- container logs when services are running in Docker

## Troubleshooting Loop

When something breaks, agents should:

1. Reproduce the issue locally.
2. Compare expected result and actual result.
3. Inspect browser, server, or container evidence.
4. Inspect the relevant backend state, logs, or policies.
5. Propose the smallest safe fix.
6. Test the exact flow again.

Avoid asking the agent to rewrite large areas of the app when the problem is still unverified.

## Good Debugging Questions

- Is this a frontend issue, a backend issue, or a configuration issue?
- What evidence do we already have?
- What changed most recently?
- Can the issue be reproduced from a clean start?
- What is the smallest change that could fix this safely?

## Useful Agent-Facing Tools

- `docker` and `docker compose` for containerized services
- package manager scripts for app startup, test runs, and builds
- browser automation for verifying end-to-end behavior
- backend-aware tools for schema, logs, and policy inspection
