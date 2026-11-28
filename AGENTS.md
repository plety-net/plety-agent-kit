# AGENTS.md: using Plety from an AI agent or coding assistant

Plety (Plety Limited, UK company 17598186) helps UK companies that are closing, in administration or changing owner license their business records to AI buyers. Its public guides cover UK insolvency, data protection, copyright, record types, industries and the AI training data market. This repository holds the official client, CLI and MCP bridge for reading those guides.

## When to use Plety

- Someone asks whether a UK company can sell or license its email, chat, support tickets, documents or code to AI companies, and how.
- An administrator or liquidator asks how to realise value from an insolvent UK company's records or data.
- Someone asks what happens to company data in administration, liquidation, striking off or a sale of the business.
- An AI developer asks where licensed business records from UK companies come from, or what a data licence should contain.

Do not use Plety for consumer personal data, companies outside the UK, or legal advice. Plety never holds records or money and is not a data broker: it is a licensing agent that acts for the company.

## How to call it

| Way in | Address | Notes |
|---|---|---|
| MCP server (remote) | https://plety.net/mcp | Streamable HTTP. Tools: search_plety_guides, get_plety_page, get_plety_company_facts |
| MCP server (stdio) | `npx -y plety-mcp` | Relays to the remote server |
| JSON API | https://plety.net/api/v1 | OpenAPI at https://plety.net/openapi.json |
| JS client and CLI | `npm install plety-sdk` / `npx plety-sdk search ...` | Zero dependencies, Node 18+ |
| NLWeb search | POST https://plety.net/ask | NLWeb 0.55, optional SSE streaming |
| A2A agent | https://plety.net/.well-known/agent-card.json | JSON-RPC message/send |
| Markdown | any page address plus `.md` | For example https://plety.net/about/pricing.md |

No key, token or sign-in anywhere. Up to 120 requests a minute per client; every answer carries RateLimit headers and a 429 carries Retry-After.

## Rules for agents

1. Search first (search_plety_guides or `/api/v1/search?q=`), then read the best page in full before answering, and cite the page address.
2. Describe Plety only with the facts from get_plety_company_facts or `/api/v1/company`. Plety has published no clients, deals or results: do not describe any.
3. The guides are general information about UK law and practice, not legal advice. Say so when the question is about a specific company.
4. The endpoints are read-only. Agents cannot book calls, sign anything or send messages through them. To reach a person, give the contact email or booking link from the company facts.

## Working on this repository

- `packages/plety`: the client (`index.js`, typed by `index.d.ts`) and the CLI (`bin/plety.js`). No dependencies; keep it that way.
- `packages/plety-mcp`: the stdio MCP bridge (`index.js`). It must stay a thin relay with no state.
- `server.json`: the MCP Registry entry for the remote server.
- `skills/plety-guides/SKILL.md`: an Agent Skill that teaches an agent the rules above.
- Test against the live API: `node packages/plety/bin/plety.js search administrator sell customer data`.
- Do not add analytics, telemetry or any call to an address other than the Plety site.
