# plety-sdk: the Plety JavaScript SDK and CLI

Official JavaScript client and CLI for the Plety API: search and read Plety's public guides on licensing UK company records to AI buyers. Read-only, no key, zero dependencies, Node 18 or later.

```bash
npm install plety-sdk
npx plety-sdk search who signs a data licence in a liquidation
npx plety-sdk read /about/pricing
npx plety-sdk pages --section insolvency
npx plety-sdk company --json
```

```js
import { Plety } from 'plety-sdk';
const plety = new Plety();
const { results } = await plety.search('can an administrator sell customer data', { limit: 3 });
const md = await plety.page(results[0].url, { format: 'markdown' });
for await (const p of plety.allPages({ section: 'questions' })) console.log(p.title);
const facts = await plety.company();
const nl = await plety.ask('what happens to company data when a company is dissolved');
```

Errors throw `PletyError` with `status`, `code`, `hint` and, on a 429, `retryAfter` in seconds. Limit: 120 requests a minute per client.

Docs: [Plety JavaScript SDK](https://plety.net/about/sdk), [Plety CLI](https://plety.net/about/cli), [Plety API reference](https://plety.net/about/api). The guides are general information about UK law and practice, not legal advice. MIT licence, Plety Limited (UK company 17598186).
