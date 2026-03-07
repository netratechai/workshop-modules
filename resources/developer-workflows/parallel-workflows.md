# Parallel Workflows

Use this guide when one coding session is not enough and the work can be split into independent parts.

Reference:

- [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)
- [Claude Code subagents documentation](https://code.claude.com/docs/en/sub-agents)

## When Parallel Work Helps

Parallel workflows are useful when:

- different parts of the task can be explored independently
- frontend, backend, and testing can move at the same time
- you want competing debugging hypotheses tested in parallel
- you want multiple reviewers to examine the same change from different angles

Parallel work is usually a bad fit when:

- tasks are mostly sequential
- multiple workers would touch the same file
- the work has many tight dependencies
- the overhead of coordination is larger than the task itself

## Agent-Facing Entry Points

### Subagent Entry Points

Useful entry points include:

- `/agents` for managing Claude Code subagents
- `claude agents` for listing configured agents
- `claude --agents` for session-scoped subagent definitions

The Claude Code subagents docs describe subagents as specialized assistants with their own context window, custom prompt, tool access, and independent permissions. [Claude Code subagents documentation](https://code.claude.com/docs/en/sub-agents)

### Agent Team Entry Points

Useful entry points include:

- `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` in environment or settings
- `claude --teammate-mode in-process` when forcing in-process mode
- `tmux` or iTerm2 when using split-pane workflows

The Claude Code agent teams docs describe a lead session coordinating multiple teammates through a shared task list and direct inter-agent messaging. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

## Choose The Right Model

### Single Session

Use a single session when the work is tightly coupled, order-dependent, or small enough to keep in one context window.

### Subagents

Use subagents when you want focused helpers that do research, review, or verification and then report back to the main session.

Subagents are best when:

- only the result matters
- the main session should stay in control of coordination
- workers do not need to talk to each other

## What Makes Subagents Different

According to the Claude Code documentation, subagents are specialized assistants that run in their own context window with a custom prompt, specific tool access, and independent permissions. They help preserve context, enforce constraints, reuse focused configurations, and can even control cost by routing some work to smaller models. [Claude Code subagents documentation](https://code.claude.com/docs/en/sub-agents)

This makes subagents a strong fit when you want:

- isolated exploration that does not clutter the main conversation
- a focused reviewer, debugger, or researcher with limited tools
- reusable task-specific behavior across projects
- a helper that returns a summary without coordinating with other workers

The Claude Code docs also note that subagents work within a single session, while agent teams coordinate across separate sessions. If teammates need to communicate directly with each other, agent teams are the better fit. [Claude Code subagents documentation](https://code.claude.com/docs/en/sub-agents) [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

## Common Subagent Patterns

Useful subagent patterns include:

- an explore or research helper for codebase discovery
- a code reviewer that stays read-only
- a debugger that can inspect logs and propose a minimal fix
- a test runner that isolates noisy output from the main conversation
- a domain-specific helper with preloaded skills or restricted tools

Subagents are especially useful when the work is self-contained and you want the main session to remain the single coordinator.

### Agent Teams

Use agent teams when multiple Claude Code sessions need to coordinate directly through a shared task list and teammate messaging.

Agent teams are best for:

- research and review from multiple perspectives
- new modules or features that can be owned separately
- debugging with competing hypotheses
- cross-layer work where different teammates can own frontend, backend, and tests

## What Makes Agent Teams Different

According to the Claude Code documentation, agent teams are experimental, disabled by default, and work best when teammates can operate independently. Each teammate gets its own context window, can message other teammates directly, and works from a shared task list coordinated by a lead session. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

This is different from subagents, which only report results back to the main agent and do not coordinate with each other. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

## How To Enable Agent Teams

Agent teams are disabled by default. Claude Code documents enabling them through the `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` environment variable or `settings.json`. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

Example:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

## Practical Best Practices

### Give Teammates Clear Boundaries

Try to split work so teammates own different files or clearly separate tasks. Two teammates editing the same file is where parallelism stops helping.

### Start Small

Claude Code recommends starting with research and review tasks if you are new to agent teams, because they have clearer boundaries and lower coordination risk. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

### Keep Tasks Sized Reasonably

The Claude Code docs recommend starting with about 3-5 teammates for many workflows and breaking the work into enough tasks that everyone has something meaningful to do without constant coordination overhead. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

### Watch The Cost

Agent teams use significantly more tokens than a single session because each teammate is a separate Claude instance with its own context window. Use them where parallel exploration adds real value. [Claude Code agent teams documentation](https://code.claude.com/docs/en/agent-teams)

### Monitor, Don’t Abandon

Parallel work still needs steering. Check progress, redirect weak approaches, and do not assume more agents automatically means better outcomes.

## Useful Supporting Tools

- `git worktree` when parallel work needs isolated copies of the repository
- `tmux` or iTerm2 when split-pane coordination is helpful
- shared task lists or progress files when sessions need clearer handoff
- browser automation and test commands when parallel workers need strong verification loops

## Good Example Use Cases

- one teammate reviews security implications
- one teammate checks performance impact
- one teammate verifies test coverage
- one teammate investigates a frontend bug
- one teammate investigates backend or data causes
- one teammate focuses on reproducible test evidence

## Common Mistakes

- using agent teams for simple tasks
- spawning too many teammates too early
- letting multiple teammates edit the same area
- failing to give enough context in the spawn prompt
- forgetting that the feature is still experimental and has known limitations

## Rule Of Thumb

- use a single session for sequential work
- use subagents for focused helpers
- use agent teams only when teammates need real independence and coordination
