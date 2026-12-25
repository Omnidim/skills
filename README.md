# OmniDimension skills

![Ask your agent and it makes the call: a terminal that books a dental appointment, and the call card](https://raw.githubusercontent.com/Omnidim/skills/main/assets/banner.png)

[![Release](https://img.shields.io/github/v/release/Omnidim/skills)](https://github.com/Omnidim/skills/releases)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache_2.0-blue)](./LICENSE)
[![Checked against the MCP server](https://github.com/Omnidim/skills/actions/workflows/check-against-server.yml/badge.svg)](https://github.com/Omnidim/skills/actions/workflows/check-against-server.yml)
[![M8ven Score](https://m8ven.ai/badge/mcp/omnidim-skills-u6y4vv?v=3252980824cfb63bff3c408cfa5a4bf7)](https://m8ven.ai/mcp/omnidim-skills-u6y4vv?s=readme)

These skills teach your AI assistant to build phone agents on [OmniDimension](https://omnidim.io). You describe the agent you want, and your assistant designs the call with you, sets up the voice and the number, and rings your phone so you can hear the agent before anyone else does.

Say you run a plumbing company. You tell Claude "build an agent that answers our phone and books repair visits". It asks you a few questions, shows you the call plan, connects your calendar, and calls you to test it. If something sounds off on that call, you tell it what to change.

## Install

**Claude Code** gets all six skills and the OmniDimension connection in one step:

```
/plugin install omnidim --marketplace Omnidim/skills
```

On Claude Code before version 2.1.275, run `/plugin marketplace add Omnidim/skills`, then `/plugin install omnidim@omnidim`.

**Claude.ai and the Claude desktop app** connect with one link:

1. Open the [connectors page](https://claude.ai/customize/connectors), select **Add**, then **Add custom connector**.
2. Name it OmniDimension and paste `https://mcp.omnidim.io/mcp`.
3. Connect it and sign in.

This works on every Claude plan. On Team and Enterprise plans, an owner adds it first. The [Claude guide](https://docs.omnidim.io/docs/mcp/connect/claude-desktop) has the details.

**Hermes Agent** (0.23 or later) gets all the skills and the connection:

```
hermes plugins install Omnidim/skills
hermes plugins enable omnidim
hermes mcp add omnidim --url https://mcp.omnidim.io/mcp --auth oauth
```

The last line opens your browser so you can sign in. Hermes asks you before anything that places a call, sends a message or spends money.

What the Hermes plugin does: it adds the skills and a connection to OmniDimension's hosted server, `https://mcp.omnidim.io/mcp`. Each tool call and its arguments go to OmniDimension, and the results (agents, numbers, call transcripts, contacts, messages) come back into Hermes. If you'd rather run the server on your own machine with an API key, use the [npm package](https://github.com/Omnidim/omnidim-mcp-server) instead. Tools can place calls, start campaigns, send WhatsApp messages and buy numbers, and those cost money from your OmniDimension balance. Hermes keeps and refreshes your sign-in. The plugin runs no code on your machine: no shell commands, no background processes and no telemetry.

**Codex and ChatGPT** get all the skills and the connection from the [plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6b06efbef0008191886ffe2fec7d1d86). In the Codex app or ChatGPT, open **Plugins**, search for OmniDimension and select the plus button. In the Codex CLI, type `/plugins` and install OmniDimension.

To install the latest release from this repo instead:

```
codex plugin marketplace add Omnidim/skills
codex plugin add omnidim@omnidim
codex mcp login omnidim
```

The last line opens your browser so you can sign in.

**Gemini CLI** gets all the skills and the connection as one extension:

```
gemini extensions install https://github.com/Omnidim/skills
```

Then start Gemini and run `/mcp auth omnidim` to sign in.

**The skills in Codex, Grok Build, Copilot, OpenCode** and [more](https://github.com/vercel-labs/skills#readme), from [our skills.sh listing](https://skills.sh/omnidim/skills):

```
npx skills add Omnidim/skills --skill '*' -g -y
```

**Any other assistant:** copy the folders in [`skills/`](skills) into its skills folder.

The skills work through the [OmniDimension MCP server](https://github.com/Omnidim/omnidim-mcp-server) at `https://mcp.omnidim.io/mcp`. You sign in with your OmniDimension account in the browser, so you need no API key. The Claude Code plugin adds the server for you: run `/mcp` once to sign in. In Grok Build (formerly Cursor) or VS Code, one click adds it:

[![Install in Grok Build](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=omnidim&config=eyJ1cmwiOiJodHRwczovL21jcC5vbW5pZGltLmlvL21jcCJ9)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_omnidim-0098FF?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=omnidim&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.omnidim.io%2Fmcp%22%7D)

Anywhere else, ask your assistant to "connect to OmniDimension" and the `omnidim-connect` skill walks it through. The [MCP docs](https://docs.omnidim.io/docs/mcp) have the steps for each app.

## Let your coding assistant read the docs

Docs MCP lets a coding assistant search the OmniDimension docs and API reference and find the right API call. It needs no sign-in.

```bash
claude mcp add --transport http omnidim-docs https://docs.omnidim.io/mcp --scope user
```

For every other client, see the [Docs MCP guide](https://docs.omnidim.io/docs/mcp/docs-server).

## Skills

In the order you usually need them:

| Skill | Ask your assistant | What it does |
|---|---|---|
| [omnidim-connect](skills/omnidim-connect/SKILL.md) | "Connect to my OmniDimension account" | Connects your account, read-only if you want |
| [omnidim-build-agent](skills/omnidim-build-agent/SKILL.md) | "Build an agent that books repair visits for my plumbing company" | Designs and builds the agent, gives it a number, tests it with a real call, and rolls a change back if it made things worse |
| [omnidim-run-campaign](skills/omnidim-run-campaign/SKILL.md) | "Call these 500 leads about the webinar" | Drafts the campaign, adds contacts, checks calling hours and how many calls run at once, then starts it when you say go |
| [omnidim-build-workflow](skills/omnidim-build-workflow/SKILL.md) | "After each call, send hot leads to Slack" | Builds, tests and turns on the automation |
| [omnidim-test-agent](skills/omnidim-test-agent/SKILL.md) | "Test my receptionist agent before it goes live" | Plans scenarios from the agent's own tools, chats as the caller with tools that succeed or fail on purpose, judges each chat on what the agent did, and fixes the agent only when you approve |
| [omnidim-audit-calls](skills/omnidim-audit-calls/SKILL.md) | "Why did yesterday's calls fail?" | Finds the failed calls, reads the transcripts, and sums up an agent or a campaign |
| [omnidim-onboard-client](skills/omnidim-onboard-client/SKILL.md) | "Set up my new client and get them a number" | For resellers: creates and funds the client account, runs its KYC where the region needs it, and gets it a number |

Your assistant asks before anything that costs money, calls real people or changes an agent that's already live.

## A tip from real calls

For outbound calls, open with a name check of 8 words or fewer, like "Hi, am I speaking with [name]?". Then say who you are and why on the next turn. On the agents we measured, people hung up in the first 15 seconds far less often after a greeting that short. The [call tips guide](guides/guide/call-tips.md) has the numbers and a few more tips.

## What's in this repo

```
skills/<skill>/SKILL.md       when to use the skill, and which playbook to follow
skills/<skill>/<playbook>.md  the steps for one task
guides/                       short guides the playbooks link to: prompts, voices, numbers, campaigns, workflows
```

## Contributing

Found a step that's wrong or out of date? Open an issue or a pull request. Every change is checked against the OmniDimension MCP server before it merges.

To submit a new ChatGPT plugin version, run `scripts/build-chatgpt-zip.sh` and upload the ZIP at [platform.openai.com/plugins](https://platform.openai.com/plugins). The ZIP carries only the skills OpenAI has reviewed, listed at the top of that script. A skill joins the list only if it runs on the MCP tools alone.

## License

Apache 2.0
