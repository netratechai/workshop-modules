# Contributing

Thanks for contributing to this repository.

This project is a shared documentation library for AI-assisted workflows, tools, and practical findings. The best contributions make the repository more useful to the next student, builder, or maintainer.

## Good Contributions

Useful contributions include:

- new reference guides under `resources/`
- better explanations, links, or examples in existing docs
- real findings from using agents, MCP servers, plugins, or workflow tools
- shorter, clearer structure for existing documentation
- issue reports for broken links, outdated guidance, or confusing sections

## Repository Structure

- `README.md`: top-level repo overview
- `resources/`: student-facing documentation library
- `resources/<topic>/README.md`: short landing page for a topic
- `resources/<topic>/*.md`: focused deep-dive docs for that topic
- `.claude/skills/`: maintainer-facing skills and workflow playbooks

## Content Rules

When contributing docs:

- keep top-level `README.md` files concise
- put detailed content in focused `.md` files inside the relevant folder
- prefer relative markdown links between local docs
- write for reuse, not for a one-time session
- avoid presenter language and temporary workshop framing
- prefer actionable guidance over abstract descriptions

## Writing Style

- write clearly and directly
- assume readers want practical help
- use examples when they make the guidance easier to apply
- avoid bloated introductions
- keep sections modular so future contributors can extend them without rewriting everything

## Opening A Pull Request

Before opening a PR:

1. Make sure your change fits the current folder structure.
2. Add or update links from the relevant folder `README.md`.
3. Check for broken relative links.
4. Keep the change scoped to the topic you are improving.
5. If you add a new concept-heavy section, consider whether it belongs in `readings/` or a topic folder instead.

## Pull Request Checklist

- the change improves the documentation for future readers
- the affected `README.md` still stays high-level
- detailed content lives in the appropriate deep-dive file
- links are relative where possible
- wording is evergreen rather than event-specific

## Discussion Guidelines

If you are not sure where something belongs:

- open an issue first for larger structural changes
- explain the user problem you are trying to solve
- prefer extending an existing topic before creating a new top-level section
