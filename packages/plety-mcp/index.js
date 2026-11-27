#!/usr/bin/env node
// plety-mcp: runs Plety's public, read-only MCP server over stdio, for MCP clients that start local servers with npx.
// It relays each JSON-RPC message to the remote server at https://plety.net/mcp (Streamable HTTP) and
// writes the answer back. No dependencies, no key, nothing stored. Set PLETY_MCP_URL to use another address.
import { createInterface } from 'node:readline';

const URL_ = process.env.PLETY_MCP_URL || 'https://plety.net/mcp';
const send = (msg) => process.stdout.write(`${JSON.stringify(msg)}\n`);

async function relay(line) {
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: each line must be one JSON-RPC message.' } });
  }
  try {
    const res = await fetch(URL_, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'User-Agent': 'plety-mcp/1.0.0' },
      body: JSON.stringify(msg),
    });
    if (res.status === 202) return undefined; // a notification: nothing to answer
    const text = await res.text();
    if (!text) return undefined;
    const body = JSON.parse(text);
    if (body && body.jsonrpc) return send(body);
    if (Array.isArray(body)) return body.forEach(send);
    if (msg && 'id' in msg) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: (body && body.error && body.error.message) || `Remote answered ${res.status}` } });
  } catch (e) {
    if (msg && 'id' in msg) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: `Could not reach ${URL_}: ${e.message}` } });
  }
  return undefined;
}

const rl = createInterface({ input: process.stdin });
const pending = new Set();
rl.on('line', (line) => {
  if (!line.trim()) return;
  const p = relay(line).finally(() => pending.delete(p));
  pending.add(p);
});
rl.on('close', async () => {
  await Promise.all(pending);
  process.exit(0);
});
