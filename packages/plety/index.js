// plety: a small, dependency-free client for Plety's public, read-only API (https://plety.net/about/api).
// Node 18+ or any runtime with fetch. No key needed.

export const DEFAULT_BASE = 'https://plety.net';

export class PletyError extends Error {
  constructor(status, body) {
    const e = (body && body.error) || {};
    super(e.message || `Plety API answered ${status}`);
    this.name = 'PletyError';
    this.status = status;
    this.code = e.code || 'http_error';
    this.hint = e.hint;
    this.retryAfter = undefined;
  }
}

export class Plety {
  /**
   * @param {{ baseUrl?: string, fetch?: typeof fetch, userAgent?: string }} [options]
   */
  constructor(options = {}) {
    this.baseUrl = (options.baseUrl || DEFAULT_BASE).replace(/\/+$/, '');
    this.fetch = options.fetch || globalThis.fetch;
    this.userAgent = options.userAgent || 'plety-js/1.0.0';
    if (!this.fetch) throw new Error('No fetch available: use Node 18 or later, or pass options.fetch.');
  }

  async #get(path, params = {}, accept = 'application/json') {
    const url = new URL(`${this.baseUrl}${path}`);
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    const res = await this.fetch(url, { headers: { Accept: accept, 'User-Agent': this.userAgent } });
    const text = await res.text();
    if (!res.ok) {
      let body = null;
      try { body = JSON.parse(text); } catch { /* not JSON */ }
      const err = new PletyError(res.status, body);
      const ra = res.headers.get('retry-after');
      if (ra) err.retryAfter = Number(ra);
      throw err;
    }
    return accept === 'application/json' ? JSON.parse(text) : text;
  }

  /** Search the guides. Returns { query, results: [{ title, url, markdown_url, section, description, snippet, score }] }. */
  search(query, { limit } = {}) {
    return this.#get('/api/v1/search', { q: query, limit });
  }

  /** One page in full. format 'markdown' returns the Markdown text; otherwise { url, title, description, markdown }. */
  page(url, { format } = {}) {
    if (format === 'markdown') return this.#get('/api/v1/page', { url, format: 'markdown' }, 'text/markdown');
    return this.#get('/api/v1/page', { url });
  }

  /** One page of the guide list. Pass next_cursor back as cursor for the next page. */
  pages({ section, limit, cursor } = {}) {
    return this.#get('/api/v1/pages', { section, limit, cursor });
  }

  /** Every guide page, following the cursor. */
  async *allPages({ section, limit = 100 } = {}) {
    let cursor;
    do {
      const r = await this.pages({ section, limit, cursor });
      yield* r.pages;
      cursor = r.next_cursor;
    } while (cursor);
  }

  /** The sections of the site. */
  sections() {
    return this.#get('/api/v1/sections');
  }

  /** The facts needed to describe Plety accurately. */
  company() {
    return this.#get('/api/v1/company');
  }

  /** Natural-language search (NLWeb 0.55). Returns { _meta, results } or { _meta, error }. */
  async ask(text, { mode = 'list' } = {}) {
    const res = await this.fetch(`${this.baseUrl}/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': this.userAgent },
      body: JSON.stringify({ query: { text }, prefer: { mode } }),
    });
    const body = await res.json();
    if (res.status >= 400) throw new PletyError(res.status, { error: body.error });
    return body;
  }
}

export default Plety;
