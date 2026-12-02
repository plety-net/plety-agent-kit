# plety-mcp

The Plety MCP server over stdio. MCP clients that start local servers can run it with `npx -y plety-mcp`; it relays every message to Plety's remote, read-only MCP server at https://plety.net/mcp. No key, no state, no dependencies.

```json
{ "mcpServers": { "plety": { "command": "npx", "args": ["-y", "plety-mcp"] } } }
```

Clients that support remote servers can connect directly instead:

```json
{ "mcpServers": { "plety": { "type": "http", "url": "https://plety.net/mcp" } } }
```

Tools: `search_plety_guides` (search Plety's guides on licensing UK company records to AI buyers), `get_plety_page` (read one page in full as Markdown with its sources) and `get_plety_company_facts` (the facts needed to describe Plety). All read-only.

Docs: [Plety MCP server](https://plety.net/about/mcp-server). Set `PLETY_MCP_URL` to relay to another address. MIT licence, Plety Limited (UK company 17598186).
