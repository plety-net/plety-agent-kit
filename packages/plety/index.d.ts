export declare const DEFAULT_BASE: string;

export interface SearchResult {
  title: string;
  url: string;
  markdown_url?: string;
  section?: string;
  description: string;
  snippet?: string;
  score?: number;
}

export interface PageSummary {
  title: string;
  url: string;
  markdown_url?: string;
  section?: string;
  description?: string;
  updated?: string;
}

export interface Page {
  url: string;
  title: string;
  description?: string;
  markdown: string;
}

export interface CompanyFacts {
  name: string;
  legal_name: string;
  company_number: string;
  registered_office?: string;
  summary: string;
  never_does?: string;
  how_paid?: string;
  contact_email: string;
  book_a_call?: string;
  [key: string]: unknown;
}

export interface NlwebResponse {
  _meta: { response_type: 'answer' | 'failure'; response_format?: string; version: string };
  results?: Array<Record<string, unknown> & { '@type': string }>;
  error?: { code: string; message?: string };
}

export declare class PletyError extends Error {
  status: number;
  code: string;
  hint?: string;
  retryAfter?: number;
}

export declare class Plety {
  constructor(options?: { baseUrl?: string; fetch?: typeof fetch; userAgent?: string });
  baseUrl: string;
  search(query: string, options?: { limit?: number }): Promise<{ query: string; results: SearchResult[] }>;
  page(url: string, options: { format: 'markdown' }): Promise<string>;
  page(url: string, options?: { format?: 'json' }): Promise<Page>;
  pages(options?: { section?: string; limit?: number; cursor?: string }): Promise<{ section: string | null; total: number; pages: PageSummary[]; next_cursor: string | null }>;
  allPages(options?: { section?: string; limit?: number }): AsyncGenerator<PageSummary>;
  sections(): Promise<{ sections: Array<{ id: string; label: string; url: string; pages?: number }> }>;
  company(): Promise<CompanyFacts>;
  ask(text: string, options?: { mode?: 'list' | 'list, summarize' }): Promise<NlwebResponse>;
}

export default Plety;
