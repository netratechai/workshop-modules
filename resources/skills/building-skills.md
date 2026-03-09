# The Complete Guide To Building Skills For Claude

A skill is a set of instructions, packaged as a simple folder, that teaches Claude how to handle specific tasks or workflows. Instead of re-explaining your preferences, processes, and domain expertise in every conversation, skills let you teach Claude once and benefit every time.

Skills work well when you have repeatable workflows: generating frontend designs from specs, conducting research with consistent methodology, creating documents that follow your team's style guide, or orchestrating multi-step processes. They work across Claude.ai, Claude Code, and the API without modification.

Source: [The Complete Guide to Building Skills for Claude](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf) (Anthropic, January 2026).

## Fundamentals

### What A Skill Contains

```
your-skill-name/
├── SKILL.md                  # Required - main skill file
├── scripts/                  # Optional - executable code
│    ├── process_data.py
│    └── validate.sh
├── references/               # Optional - documentation
│    ├── api-guide.md
│    └── examples/
└── assets/                   # Optional - templates, etc.
     └── report-template.md
```

- **SKILL.md** (required): instructions in Markdown with YAML frontmatter
- **scripts/**: executable code (Python, Bash, etc.)
- **references/**: documentation loaded as needed
- **assets/**: templates, fonts, icons used in output

### Core Design Principles

**Progressive disclosure.** Skills use a three-level system to minimize token usage:

1. **YAML frontmatter** is always loaded in Claude's system prompt. It tells Claude when to use the skill without loading the full content.
2. **SKILL.md body** is loaded when Claude thinks the skill is relevant. Contains the full instructions.
3. **Linked files** in the skill directory are loaded only as needed.

**Composability.** Claude can load multiple skills simultaneously. Your skill should work well alongside others.

**Portability.** Skills work identically across Claude.ai, Claude Code, and the API, provided the environment supports any dependencies.

### Skills And MCP

MCP provides the professional kitchen: access to tools, ingredients, and equipment. Skills provide the recipes: step-by-step instructions on how to create something valuable.

| | MCP (Connectivity) | Skills (Knowledge) |
|---|---|---|
| **Purpose** | Connects Claude to your service | Teaches Claude how to use your service effectively |
| **Function** | Provides real-time data access and tool invocation | Captures workflows and best practices |
| **Scope** | What Claude can do | How Claude should do it |

Without skills, users connect your MCP but don't know what to do next. With skills, pre-built workflows activate automatically, tool usage is consistent, and the learning curve drops.

## Planning And Design

### Start With Use Cases

Before writing any code, identify 2-3 concrete use cases your skill should enable.

```
Use Case: Project Sprint Planning
Trigger: User says "help me plan this sprint" or "create sprint tasks"
Steps:
1. Fetch current project status from Linear (via MCP)
2. Analyze team velocity and capacity
3. Suggest task prioritization
4. Create tasks in Linear with proper labels and estimates
Result: Fully planned sprint with tasks created
```

Ask yourself:

- What does a user want to accomplish?
- What multi-step workflows does this require?
- Which tools are needed (built-in or MCP)?
- What domain knowledge or best practices should be embedded?

### Three Common Categories

**Category 1: Document and asset creation.** Creating consistent, high-quality output (documents, presentations, apps, designs, code). Key techniques: embedded style guides, template structures, quality checklists. No external tools required.

**Category 2: Workflow automation.** Multi-step processes that benefit from consistent methodology. Key techniques: step-by-step workflow with validation gates, templates, iterative refinement loops.

**Category 3: MCP enhancement.** Workflow guidance that enhances the tool access an MCP server provides. Key techniques: coordinates multiple MCP calls in sequence, embeds domain expertise, provides context users would otherwise need to specify.

### Technical Requirements

**SKILL.md naming:** must be exactly `SKILL.md` (case-sensitive). No variations like `SKILL.MD` or `skill.md`.

**Skill folder naming:** use kebab-case.

- `notion-project-setup` ✅
- `Notion Project Setup` ❌
- `notion_project_setup` ❌
- `NotionProjectSetup` ❌

**No README.md** inside your skill folder. All documentation goes in `SKILL.md` or `references/`. Use a repo-level README for human visitors when distributing via GitHub.

## YAML Frontmatter

The YAML frontmatter is how Claude decides whether to load your skill. This is the most important part to get right.

### Required Fields

```yaml
---
name: your-skill-name
description: What it does. Use when user asks to [specific phrases].
---
```

**name (required):** kebab-case only. No spaces or capitals. Should match folder name.

**description (required):** must include both what the skill does and when to use it (trigger conditions). Under 1024 characters. No XML tags (`<` or `>`). Include specific tasks users might say and mention file types if relevant.

### Optional Fields

```yaml
---
name: skill-name
description: [required description]
license: MIT
allowed-tools: "Bash(python:*) Bash(npm:*) WebFetch"
metadata:
  author: Company Name
  version: 1.0.0
  mcp-server: server-name
  category: productivity
  tags: [project-management, automation]
  documentation: https://example.com/docs
  support: support@example.com
---
```

### Security Restrictions

- XML angle brackets (`<` `>`) are forbidden in frontmatter
- Skills with "claude" or "anthropic" in the name are reserved
- Frontmatter appears in Claude's system prompt, so malicious content could inject instructions

## Writing Effective Descriptions

The description field follows this structure: `[What it does] + [When to use it] + [Key capabilities]`

Good descriptions:

```yaml
# Specific and actionable
description: Analyzes Figma design files and generates developer handoff
  documentation. Use when user uploads .fig files, asks for "design specs",
  "component documentation", or "design-to-code handoff".

# Includes trigger phrases
description: Manages Linear project workflows including sprint planning,
  task creation, and status tracking. Use when user mentions "sprint",
  "Linear tasks", "project planning", or asks to "create tickets".

# Clear value proposition
description: End-to-end customer onboarding workflow for PayFlow. Handles
  account creation, payment setup, and subscription management. Use when
  user says "onboard new customer", "set up subscription", or "create
  PayFlow account".
```

Bad descriptions:

```yaml
# Too vague
description: Helps with projects.

# Missing triggers
description: Creates sophisticated multi-page documentation systems.

# Too technical, no user triggers
description: Implements the Project entity model with hierarchical relationships.
```

## Writing The Main Instructions

After the frontmatter, write the actual instructions in Markdown. Recommended structure:

```markdown
---
name: your-skill
description: [...]
---

# Your Skill Name

## Instructions

### Step 1: [First Major Step]
Clear explanation of what happens.

Example:
  python scripts/fetch_data.py --project-id PROJECT_ID
  Expected output: [describe what success looks like]

## Examples

### Example 1: [Common Scenario]
User says: "Set up a new marketing campaign"
Actions:
1. Fetch existing campaigns via MCP
2. Create new campaign with provided parameters
Result: Campaign created with confirmation link

## Troubleshooting

### Error: [Common error message]
Cause: [Why it happens]
Solution: [How to fix]
```

### Best Practices

**Be specific and actionable:**

- Good: "Run `python scripts/validate.py --input {filename}` to check data format. If validation fails, common issues include missing required fields (add them to the CSV) and invalid date formats (use YYYY-MM-DD)."
- Bad: "Validate the data before proceeding."

**Include error handling:**

```markdown
## Common Issues

### MCP Connection Failed
If you see "Connection refused":
1. Verify MCP server is running: Check Settings > Extensions
2. Confirm API key is valid
3. Try reconnecting: Settings > Extensions > [Your Service] > Reconnect
```

**Reference bundled resources clearly:**

```markdown
Before writing queries, consult `references/api-patterns.md` for:
- Rate limiting guidance
- Pagination patterns
- Error codes and handling
```

**Use progressive disclosure.** Keep `SKILL.md` focused on core instructions. Move detailed documentation to `references/` and link to it. Keep `SKILL.md` under 5,000 words.

## Testing And Iteration

Skills can be tested at varying levels of rigor:

- **Manual testing in Claude.ai**: run queries directly and observe behavior. Fast iteration, no setup required.
- **Scripted testing in Claude Code**: automate test cases for repeatable validation across changes.
- **Programmatic testing via skills API**: build evaluation suites that run systematically against defined test sets.

### Triggering Tests

Ensure your skill loads at the right times:

```
Should trigger:
- "Help me set up a new ProjectHub workspace"
- "I need to create a project in ProjectHub"
- "Initialize a ProjectHub project for Q4 planning"

Should NOT trigger:
- "What's the weather in San Francisco?"
- "Help me write Python code"
- "Create a spreadsheet" (unless your skill handles sheets)
```

### Functional Tests

Verify the skill produces correct outputs:

```
Test: Create project with 5 tasks
Given: Project name "Q4 Planning", 5 task descriptions
When: Skill executes workflow
Then:
   - Project created in ProjectHub
   - 5 tasks created with correct properties
   - All tasks linked to project
   - No API errors
```

### Performance Comparison

Prove the skill improves results vs. baseline:

```
Without skill:
- User provides instructions each time
- 15 back-and-forth messages
- 3 failed API calls requiring retry
- 12,000 tokens consumed

With skill:
- Automatic workflow execution
- 2 clarifying questions only
- 0 failed API calls
- 6,000 tokens consumed
```

### Iteration Signals

**Undertriggering** (skill doesn't load when it should): add more detail and keywords to the description.

**Overtriggering** (skill loads for unrelated queries): add negative triggers, be more specific, clarify scope.

**Execution issues** (inconsistent results, API failures, user corrections needed): improve instructions, add error handling.

### Using The Skill-Creator

The skill-creator skill, available in Claude.ai and Claude Code, helps you build and iterate on skills. It generates skills from natural language descriptions, produces properly formatted SKILL.md with frontmatter, flags common issues, and suggests test cases.

To use it: "Use the skill-creator skill to help me build a skill for [your use case]"

## Patterns

These patterns emerged from skills created by early adopters and internal teams.

### Pattern 1: Sequential Workflow Orchestration

Use when your users need multi-step processes in a specific order.

```markdown
## Workflow: Onboard New Customer

### Step 1: Create Account
Call MCP tool: `create_customer`
Parameters: name, email, company

### Step 2: Setup Payment
Call MCP tool: `setup_payment_method`
Wait for: payment method verification

### Step 3: Create Subscription
Call MCP tool: `create_subscription`
Parameters: plan_id, customer_id (from Step 1)

### Step 4: Send Welcome Email
Call MCP tool: `send_email`
Template: welcome_email_template
```

Key techniques: explicit step ordering, dependencies between steps, validation at each stage, rollback instructions for failures.

### Pattern 2: Multi-MCP Coordination

Use when workflows span multiple services.

```markdown
### Phase 1: Design Export (Figma MCP)
1. Export design assets from Figma
2. Generate design specifications
3. Create asset manifest

### Phase 2: Asset Storage (Drive MCP)
1. Create project folder in Drive
2. Upload all assets
3. Generate shareable links

### Phase 3: Task Creation (Linear MCP)
1. Create development tasks
2. Attach asset links to tasks
3. Assign to engineering team

### Phase 4: Notification (Slack MCP)
1. Post handoff summary to #engineering
2. Include asset links and task references
```

Key techniques: clear phase separation, data passing between MCPs, validation before moving to next phase.

### Pattern 3: Iterative Refinement

Use when output quality improves with iteration.

```markdown
### Initial Draft
1. Fetch data via MCP
2. Generate first draft report
3. Save to temporary file

### Quality Check
1. Run validation script: `scripts/check_report.py`
2. Identify issues (missing sections, inconsistent formatting, data errors)

### Refinement Loop
1. Address each identified issue
2. Regenerate affected sections
3. Re-validate
4. Repeat until quality threshold met

### Finalization
1. Apply final formatting
2. Generate summary
3. Save final version
```

Key techniques: explicit quality criteria, iterative improvement, validation scripts, knowing when to stop.

### Pattern 4: Context-Aware Tool Selection

Use when the same outcome requires different tools depending on context.

```markdown
### Decision Tree
1. Check file type and size
2. Determine best storage location:
    - Large files (>10MB): Use cloud storage MCP
    - Collaborative docs: Use Notion/Docs MCP
    - Code files: Use GitHub MCP
    - Temporary files: Use local storage

### Execute Storage
Based on decision:
- Call appropriate MCP tool
- Apply service-specific metadata
- Generate access link
```

Key techniques: clear decision criteria, fallback options, transparency about choices.

### Pattern 5: Domain-Specific Intelligence

Use when your skill adds specialized knowledge beyond tool access.

```markdown
### Before Processing (Compliance Check)
1. Fetch transaction details via MCP
2. Apply compliance rules:
    - Check sanctions lists
    - Verify jurisdiction allowances
    - Assess risk level
3. Document compliance decision

### Processing
IF compliance passed:
  - Process transaction with fraud checks
ELSE:
  - Flag for review
  - Create compliance case

### Audit Trail
- Log all compliance checks
- Record processing decisions
- Generate audit report
```

Key techniques: domain expertise embedded in logic, compliance before action, comprehensive documentation.

## Distribution

### Installing Skills

**For individual users:**

1. Download or clone the skill folder
2. Zip the folder if needed
3. Upload to Claude.ai via Settings > Capabilities > Skills
4. Or place in Claude Code skills directory

**For organizations:** admins can deploy skills workspace-wide with automatic updates and centralized management.

### Using Skills Via API

The API provides direct control over skill management:

- `/v1/skills` endpoint for listing and managing skills
- Add skills to Messages API requests via the `container.skills` parameter
- Version control through the Claude Console
- Works with the Claude Agent SDK for building custom agents

Skills in the API require the Code Execution Tool beta.

### Hosting And Sharing

1. Host on GitHub with a public repo, clear README, and example usage
2. Link to skills from your MCP documentation
3. Create an installation guide with step-by-step setup instructions

## Troubleshooting

### Skill Won't Upload

**"Could not find SKILL.md in uploaded folder"**: file not named exactly `SKILL.md`. Rename it (case-sensitive).

**"Invalid frontmatter"**: YAML formatting issue. Make sure you have `---` delimiters and properly closed quotes.

**"Invalid skill name"**: name has spaces or capitals. Use kebab-case.

### Skill Doesn't Trigger

Revise your description field. Ask Claude: "When would you use the [skill name] skill?" to see what it picks up.

Quick checklist:

- Is it too generic? ("Helps with projects" won't trigger reliably)
- Does it include trigger phrases users would actually say?
- Does it mention relevant file types if applicable?

### Skill Triggers Too Often

Add negative triggers or be more specific:

```yaml
description: Advanced data analysis for CSV files. Use for statistical
  modeling, regression, clustering. Do NOT use for simple data exploration
  (use data-viz skill instead).
```

### Instructions Not Followed

Common causes:

- **Instructions too verbose**: keep instructions concise, use bullet points and numbered lists, move detailed reference to separate files
- **Instructions buried**: put critical instructions at the top, use `## Important` or `## Critical` headers
- **Ambiguous language**: replace "validate things properly" with explicit checklists of what to verify
- **For critical validations**: consider bundling a script that performs checks programmatically rather than relying on language instructions

## Quick Checklist

### Before You Start

- Identified 2-3 concrete use cases
- Tools identified (built-in or MCP)
- Planned folder structure

### During Development

- Folder named in kebab-case
- SKILL.md file exists (exact spelling)
- YAML frontmatter has `---` delimiters
- name field: kebab-case, no spaces, no capitals
- description includes WHAT and WHEN
- No XML tags (`<` `>`) anywhere
- Instructions are clear and actionable
- Error handling included
- Examples provided
- References clearly linked

### Before Upload

- Tested triggering on obvious tasks
- Tested triggering on paraphrased requests
- Verified doesn't trigger on unrelated topics
- Functional tests pass
- Tool integration works (if applicable)

### After Upload

- Test in real conversations
- Monitor for under/over-triggering
- Collect user feedback
- Iterate on description and instructions
