# AGENTS.md

Skills, playbooks and guides for using [OmniDimension](https://omnidim.io) from an AI assistant, plus the plugin manifests that install them. This repo is public.

## Layout

| Path | What it holds |
|---|---|
| `skills/<skill>/SKILL.md` | When to use the skill, and which playbook to follow |
| `skills/<skill>/<playbook>.md` | The steps for one task |
| `guides/guide/`, `guides/reference/` | Topics the playbooks link to as `omnidim://guide/<file>` and `omnidim://reference/<file>` |
| `plugin.json`, `.claude-plugin/`, `.cursor-plugin/`, `.agents/plugins/`, `gemini-extension.json`, `mcp.json` | Plugin, marketplace and MCP server manifests |
| `after-install.md` | What Hermes users read after install |
| `scripts/build-chatgpt-zip.sh` | Builds the ChatGPT plugin ZIP from the skills listed at the top of the script |
| `scripts/build-skills-index.mjs` | Builds the [Agent Skills index](https://github.com/cloudflare/agent-skills-discovery-rfc) and one archive per skill |

## Rules the check enforces

The [MCP server](https://github.com/Omnidim/omnidim-mcp-cloud) serves `skills/` and `guides/`, so its tests read these files.

- `SKILL.md` frontmatter: `name` equals the folder name. `description` contains "Use when" and is at most 1024 characters.
- Playbook frontmatter: `name` is the file name with underscores (`audit-calls.md` is `audit_calls`) and is unique. `arguments` is optional. The first line after the frontmatter is a `# ` title, which the server shows as the description.
- Guide frontmatter: `name` and `description`.
- A camelCase word in any Markdown file under `skills/` or `guides/` counts as a tool name. It must be a tool the server has.
- Every relative `.md` link in a skill folder, and every `omnidim://` link, must resolve.
- A new skill folder needs a `REACH` entry in the server's `app/skills.py`.

## Check a change

1. Validate the plugin:

   ```bash
   npx -y @anthropic-ai/claude-code@2.1.331 plugin validate .
   ```

2. If you changed `skills/` or `guides/`, run the server tests. Clone the server next to this repo, then copy your files into it:

   ```bash
   git clone https://github.com/Omnidim/omnidim-mcp-cloud ../omnidim-mcp-cloud
   rm -rf ../omnidim-mcp-cloud/app/vendor/omnidim-skills
   mkdir -p ../omnidim-mcp-cloud/app/vendor/omnidim-skills
   cp -R skills guides ../omnidim-mcp-cloud/app/vendor/omnidim-skills/
   ```

3. In the server clone, follow the `server-tests` job in [`check-against-server.yml`](.github/workflows/check-against-server.yml). It has the Python setup, the environment variables, the Postgres service and the test files.

## Releases

- Use Conventional Commit titles. [release-please](release-please-config.json) lists `feat`, `fix` and `revert` in the changelog.
- release-please opens the release PR from `main`. Merging that PR tags the release and starts the ClawHub publish.
- The release also starts `attach-skills-index`, which adds `index.json` and one ZIP per skill to it. If that run fails, start it again by hand with the release tag. `https://omnidim.io/.well-known/agent-skills/index.json` redirects to the index of the latest release.
- release-please writes `CHANGELOG.md`, `.release-please-manifest.json` and the `version` in the manifests. Leave all of them to it.
- The server takes `skills/` and `guides/` from `main`, not from a release tag. Its [`skills-sync` workflow](https://github.com/Omnidim/omnidim-mcp-cloud/blob/main/.github/workflows/skills-sync.yml) opens a PR there every day when they differ.
