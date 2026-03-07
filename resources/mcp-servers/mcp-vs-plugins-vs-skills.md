# MCP Vs Plugins Vs Skills

Use this guide when you want a clearer mental model for how these pieces fit together.

## MCP Servers

MCP servers give an AI model structured access to tools, systems, and live context. Instead of relying only on prompt text, the model can inspect documentation, browse a codebase, test a UI, or query an external system through a defined interface.

MCP servers answer questions like:

- what tables exist right now
- what does the current documentation say
- what happened in the browser
- where is this code defined

## Plugins

Plugins are packaged integrations supplied by the platform or ecosystem you are using. They often make it easier to enable a service quickly without building the connection layer yourself.

Use plugins when:

- you want a fast, supported integration path
- the platform already offers the service you need
- you want to standardize setup across a team

## Skills

Skills define process. They tell the agent how to approach a task well once the tools are available.

Use skills when:

- you want a repeatable planning workflow
- you want consistent debugging or review habits
- you want to capture team-specific best practices

## A Simple Rule Of Thumb

- use MCP when the agent needs live context or tool access
- use plugins when you want a packaged service connection
- use skills when you want a repeatable way of working
