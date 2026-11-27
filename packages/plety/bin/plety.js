#!/usr/bin/env node
// plety: command line for Plety's public, read-only guides on licensing UK company records to AI buyers.
import { Plety, PletyError } from '../index.js';

const HELP = `plety: search and read Plety's public guides (https://plety.net/about)

Usage:
  plety search <words...> [--limit N]     best matching pages
  plety read <url-or-path>               one page in full, as Markdown
  plety pages [--section ID] [--limit N] list guide pages (all of them, following the cursor)
  plety sections                         the sections of the site
  plety company                          the facts needed to describe Plety
  plety ask <question...>                natural-language search (NLWeb)

Options:
  --json        print the raw JSON answer
  --base URL    use another base address (default https://plety.net)
  -h, --help    this help
  -v, --version the version

No key or sign-in is needed. General information about UK law and practice, not legal advice.`;

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return undefined; const v = args[i + 1]; args.splice(i, 2); return v; };
const has = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };

async function main() {
  if (!args.length || has('-h') || has('--help')) return console.log(HELP);
  if (has('-v') || has('--version')) return console.log('1.0.0');
  const asJson = has('--json');
  const base = flag('--base');
  const limit = flag('--limit');
  const section = flag('--section');
  const [cmd, ...rest] = args;
  const plety = new Plety({ baseUrl: base, userAgent: 'plety-cli/1.0.0' });
  const out = (x) => console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2));

  switch (cmd) {
    case 'search': {
      const q = rest.join(' ').trim();
      if (!q) throw new Error('Give some words to search for, for example: plety search administrator sell customer data');
      const r = await plety.search(q, { limit });
      if (asJson) return out(r);
      if (!r.results.length) return out(`No page matches "${q}".`);
      return out(r.results.map((x, i) => `${i + 1}. ${x.title}\n   ${x.url}\n   ${x.description}`).join('\n\n'));
    }
    case 'read':
    case 'page': {
      if (!rest[0]) throw new Error('Give a page address or path, for example: plety read /about/pricing');
      return out(asJson ? await plety.page(rest[0]) : await plety.page(rest[0], { format: 'markdown' }));
    }
    case 'pages': {
      const list = [];
      for await (const p of plety.allPages({ section, limit: limit || 100 })) list.push(p);
      return out(asJson ? list : list.map((p) => `${p.title}\n   ${p.url}`).join('\n'));
    }
    case 'sections': {
      const r = await plety.sections();
      return out(asJson ? r : r.sections.map((s) => `${s.id.padEnd(12)} ${s.label} (${s.pages ?? '?'} pages)  ${s.url}`).join('\n'));
    }
    case 'company': {
      const f = await plety.company();
      return out(asJson ? f : Object.entries(f).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join('; ') : v}`).join('\n'));
    }
    case 'ask': {
      const q = rest.join(' ').trim();
      if (!q) throw new Error('Ask a question, for example: plety ask who signs a data licence in a liquidation');
      const r = await plety.ask(q, { mode: 'list, summarize' });
      if (asJson) return out(r);
      if (r.error) return out(`${r.error.code}: ${r.error.message || ''}`);
      return out(r.results.map((x) => (x['@type'] === 'SearchSummary' ? x.text : `- ${x.name}\n  ${x.url}`)).join('\n'));
    }
    default:
      throw new Error(`Unknown command "${cmd}". Run plety --help.`);
  }
}

main().catch((e) => {
  if (e instanceof PletyError) console.error(`plety: ${e.code} (${e.status}): ${e.message}${e.hint ? `\n  ${e.hint}` : ''}${e.retryAfter ? `\n  retry after ${e.retryAfter}s` : ''}`);
  else console.error(`plety: ${e.message}`);
  process.exit(1);
});
