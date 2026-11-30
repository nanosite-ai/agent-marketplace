# nanosite.ai agent marketplace

Skills, MCP servers and rules for AI agents, by [nanosite.ai](https://nanosite.ai). The root of this repository is
agent-agnostic: any agent runtime can read it. Claude Code plugins live under [`claude/`](claude/) and in the Claude
Code catalog at [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json).

(This repository was `nanosite-ai/claude-plugins`; GitHub redirects the old name.)

## Layout

| Path | What it holds |
|---|---|
| `skills/<name>/SKILL.md` | A skill: frontmatter `name` and `description`, then a few lines on when and how to use it. |
| `skills/<name>/scripts/` | The skill's executable scripts. Page scripts (`.js`) are one function expression, `(args) => { ... }`, run in a browser page and returning compact JSON. |
| `mcp/<name>.json` | An MCP server: `{ "description", "server": { "command", "args", "env" } }` or `{ "description", "server": { "url", "headers" } }`. Secrets are references (`secret:NAME`), never values. |
| `rules/<name>.md` | A rule every agent follows (frontmatter `name` and `description`). |
| `marketplace.json` | The index of all of the above (generated). |
| `claude/` | Claude Code plugins. `claude/agent-skills` carries copies of `skills/` (generated). |
| `.claude-plugin/marketplace.json` | The Claude Code catalog (`nanosite`). |

After changing `skills/`, `mcp/` or `rules/`, run `node scripts/build.mjs`; CI fails when the generated files are out
of date.

## Rules for every skill

Read [rules/token-economy.md](rules/token-economy.md): an action an agent repeats is a script with a tiny interface,
not prose. When a site changes and a script breaks, the agent patches its copy, checks it read-only, and opens a pull
request here with the fix; a maintainer merges it.

## Use it from Agently

Agently reads this repository by default (the fleet's settings: Marketplace). Its dashboard lists the skills, MCP
servers and rules here, installs them per agent, and puts every rule into every agent's instructions.

## Use it from Claude Code

```
/plugin marketplace add nanosite-ai/agent-marketplace
/plugin install nanoflow@nanosite
/plugin install nanodev@nanosite
/plugin install agent-skills@nanosite
```

| Plugin | What it does | Source |
|---|---|---|
| `nanoflow` | Your dev workflow, live: worktrees on their own ports, tickets, PRs/CI, a dashboard pane, a progress status line, toasts and dev skills. | [nanosite-ai/nanoflow](https://github.com/nanosite-ai/nanoflow) |
| `nanodev` | Skills for working on a nano-site store or website locally. | [nanosite-ai/nanodev](https://github.com/nanosite-ai/nanodev) (`plugin/`) |
| `agent-skills` | This repository's skills. | [claude/agent-skills](claude/agent-skills) |

To enable it for everyone working in a repository, commit this to the repo's `.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "nanosite": {
      "source": { "source": "github", "repo": "nanosite-ai/agent-marketplace" }
    }
  },
  "enabledPlugins": { "nanoflow@nanosite": true }
}
```

## License

MIT
