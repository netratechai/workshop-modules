# Long-Running Agents

Use this document when you want an agent to make progress over many sessions instead of trying to solve everything in one context window.

## Why This Matters

Many agent failures are not model failures. They are workflow failures.

Common examples:

- the agent tries to do too much at once
- the next session has no clean memory of what happened before
- progress is undocumented or half-finished
- the agent declares victory too early

The most useful sources in this area are:

- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Ralph](https://github.com/snarktank/ralph)

## Pattern 1: Separate Initialization From Ongoing Work

Anthropic's harness pattern separates the first session from later sessions by using an initializer agent and then a coding agent for subsequent work. The initializer sets up the environment, including scripts, progress notes, and a structured feature list, so later sessions do not need to guess where to start. [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

What to borrow:

- use a dedicated setup pass
- create a predictable project entrypoint
- leave structured artifacts for the next session

Good artifacts:

- an `init.sh` or equivalent start script
- a progress log
- a structured task or feature list
- a clean git baseline

## Pattern 2: Work On One Small Unit At A Time

Anthropic found that asking the agent to make incremental progress on one feature at a time produced much better outcomes than letting it attempt a whole app in one shot. [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

Ralph applies a very similar principle in practice: each iteration is a fresh AI instance that picks one user story where `passes: false`, implements it, runs checks, commits the result, updates progress, and repeats. [Ralph](https://github.com/snarktank/ralph)

What to borrow:

- keep tasks small enough to finish in one session
- define a clear stop condition for each unit of work
- never let "build the whole thing" become the task

## Pattern 3: Treat Git And Progress Files As Memory

Ralph stores memory in git history, `progress.txt`, and `prd.json`. Anthropic describes a similar idea: future sessions should read recent git history, progress notes, and a feature list before touching code. [Ralph](https://github.com/snarktank/ralph) [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

What to borrow:

- commit often with descriptive messages
- leave append-only notes for future sessions
- keep a machine-readable task list when possible

Why this helps:

- a new session can get oriented quickly
- broken states are easier to recover from
- unfinished work is less ambiguous

## Pattern 4: Verify In The Browser, Not Just In Code

Anthropic found that explicit browser-based verification dramatically improved outcomes for UI work, because the agent could detect bugs that were not obvious from code or isolated tests alone. [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

What to borrow:

- verify the main flow at the start of a session
- reproduce problems as a user would experience them
- only mark a feature done after end-to-end testing

## Pattern 5: Make The Environment Easy To Re-enter

A long-running workflow works much better when a new session can answer three questions quickly:

1. Where am I?
2. What changed recently?
3. What is the next incomplete unit of work?

Anthropic explicitly calls for startup steps like checking the current directory, reading progress files, reading the feature list, restarting the dev server, and running a basic verification flow before taking on new work. [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

## When To Use These Patterns

Use them when:

- a feature is too big for one session
- you want a loop that can run repeatedly
- the same project will be touched by many agent sessions
- you want reproducible handoff between human and agent work

## Common Failure Modes

- task definitions are too large
- progress notes are vague
- the agent edits the task list instead of only updating status
- there is no reliable startup script
- there is no real verification step
- the project is left broken at the end of a session

## A Simple Starting Template

If you want a lightweight version of this pattern, start with:

- `progress.txt` for what changed and what remains
- `tasks.json` or another structured task list
- `init.sh` or a documented startup command
- a rule that each session should finish one small task and leave the app working

## Sources

- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Ralph](https://github.com/snarktank/ralph)
