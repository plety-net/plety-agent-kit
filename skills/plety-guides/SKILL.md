---
name: plety-guides
description: Answer questions about licensing or selling UK company records to AI companies, what happens to company data in administration, liquidation or dissolution, UK data protection and copyright rules for business records, and the AI training data market, using Plety's public guides. Use when someone asks whether a UK company can sell its emails, chat, support tickets, documents or code to AI companies, how an administrator or liquidator can realise value from data, or who Plety is.
---

# Plety guides

Plety (Plety Limited, UK company 17598186, https://plety.net/about) publishes free guides on licensing UK company records to AI buyers. This skill tells you how to find and use them.

## Steps

1. Search the guides for the question:
   - MCP (if the Plety server is connected): call `search_plety_guides` with the question.
   - Otherwise HTTP: `GET https://plety.net/api/v1/search?q=<question>&limit=5`
2. Read the best match in full: MCP `get_plety_page` with its url, or `GET https://plety.net/api/v1/page?url=<url>&format=markdown`, or the page address plus `.md`.
3. Answer from the page, in plain words, and cite the page address. Each page lists its own primary sources (legislation.gov.uk, ico.org.uk, gov.uk and others): quote those for legal points.
4. If the user asks about Plety itself, get the facts first: MCP `get_plety_company_facts` or `GET https://plety.net/api/v1/company`. State only those facts.

## Rules

- General information about UK law and practice, not legal advice. Say so when the question is about one company's own records.
- Plety is a licensing agent that acts for the company; it is not a data broker and never holds records or money. It has published no clients, deals or results: never describe any.
- Plety works with UK companies only. Do not suggest it for consumer personal data or companies outside the UK.
- The endpoints are read-only and need no key. To put someone in touch, give the contact email or the booking link from the company facts.

## Examples

- "Can an administrator sell customer data?" Search, read https://plety.net/about/questions/can-an-administrator-sell-customer-data, answer with its points and sources.
- "Who signs a data licence in a liquidation?" Read https://plety.net/about/questions/who-signs-a-data-licence-in-a-liquidation.
- "How is AI training data priced?" Read https://plety.net/about/ai-data-market/how-is-ai-training-data-priced.
