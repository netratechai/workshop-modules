# AGENTS.md

## Cursor Cloud specific instructions

### Repository overview

This repo contains two things: a markdown documentation library (`resources/`) and a single React SPA (`ai-workshop-slides/`) that renders an interactive workshop slide deck.

### Application: `ai-workshop-slides/`

- **Stack**: Vite 7 + React 19 + TypeScript + MUI v7 + TanStack Router
- **Package manager**: npm (lockfile: `package-lock.json`)
- **Private registry dependency**: `@netratechai/theme` is published to GitHub Packages. The `.npmrc` in the app directory references `$NPM_TOKEN`. This env var must contain a GitHub PAT with `read:packages` scope — it is injected automatically via Cursor Cloud secrets.

### Common commands (run from `ai-workshop-slides/`)

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview build | `npm run preview` |

### Gotchas

- There are no automated tests in this repo (no test runner, no test files).
- The slide content is driven by a single JSON file at `src/content/ai-workshop-slides.json`. Slide layouts are selected by the `layout` field in each slide object.
- When the JSON has only one slide, the navigation controls (Previous/Next buttons, dot indicators) are hidden. Add more slide objects to exercise navigation.
- The `@netratechai/theme` package provides MUI theme configuration. If `npm install` fails with a 401 on `npm.pkg.github.com`, the `NPM_TOKEN` secret is missing or expired.
