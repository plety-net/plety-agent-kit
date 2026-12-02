# Plety agent kit

Official tools for reading Plety's public guides on licensing UK company records to AI buyers, from code, the command line or an AI agent. Plety is Plety Limited, a UK company (number 17598186). Website: https://plety.net/about

Everything here is read-only and needs no key.

| Package or file | What it is |
|---|---|
| [`packages/plety`](packages/plety) | `plety` on npm: a zero-dependency JavaScript client for the Plety API, and the `plety` CLI |
| [`packages/plety-mcp`](packages/plety-mcp) | `plety-mcp` on npm: the Plety MCP server over stdio (`npx -y plety-mcp`), relaying to the remote server |
| [`server.json`](server.json) | The MCP Registry entry for the remote server at https://plety.net/mcp |
| [`skills/plety-guides`](skills/plety-guides/SKILL.md) | An Agent Skill: when and how an agent should use Plety's guides |
| [`AGENTS.md`](AGENTS.md) and [`.cursor/rules`](.cursor/rules/plety.mdc) | Instructions for AI coding agents |

## Quick start

```bash
npx plety-sdk search can an administrator sell customer data
npx plety-sdk read /about/questions/can-an-administrator-sell-customer-data
npx plety-sdk company
```

```js
import { Plety } from 'plety-sdk';
const plety = new Plety();
const { results } = await plety.search('who signs a data licence in a liquidation');
console.log(await plety.page(results[0].url, { format: 'markdown' }));
```

Connect an MCP client to the remote server:

```json
{ "mcpServers": { "plety": { "type": "http", "url": "https://plety.net/mcp" } } }
```

or run it locally over stdio:

```json
{ "mcpServers": { "plety": { "command": "npx", "args": ["-y", "plety-mcp"] } } }
```

## Documentation

- [Plety API reference](https://plety.net/about/api) (OpenAPI: https://plety.net/openapi.json)
- [Plety MCP server](https://plety.net/about/mcp-server): remote server at `https://plety.net/mcp`, also listed on [Glama](https://glama.ai/mcp/connectors/net.plety/plety-guides)
- [Plety JavaScript SDK](https://plety.net/about/sdk) (npm package plety-sdk)
- [Plety CLI](https://plety.net/about/cli) (npx plety-sdk)
- [Plety developer docs](https://plety.net/about/developers)
- For AI assistants: https://plety.net/about/agents and https://plety.net/llms.txt

The guides are general information about UK law and practice, not legal advice. Contact: partnerships@plety.net

MIT licence.
