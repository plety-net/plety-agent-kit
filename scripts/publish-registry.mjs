#!/usr/bin/env node
// Publishes server.json to the official MCP Registry (registry.modelcontextprotocol.io) under the domain namespace
// net.plety, proving the domain with HTTP authentication: the registry fetches
// https://plety.net/.well-known/mcp-registry-auth (the public key) and checks a timestamp signed with the
// matching Ed25519 private key.
//
//   node scripts/publish-registry.mjs <path-to-private-key.pem> [--dry-run]
//
// The private key never leaves this machine and must never be committed (.gitignore excludes *.pem).
import { createPrivateKey, createPublicKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REGISTRY = 'https://registry.modelcontextprotocol.io';
const DOMAIN = 'plety.net';
const HERE = dirname(fileURLToPath(import.meta.url));
const [keyPath, flag] = process.argv.slice(2);
if (!keyPath) {
  console.error('Usage: node scripts/publish-registry.mjs <private-key.pem> [--dry-run]');
  process.exit(1);
}
const server = JSON.parse(readFileSync(join(HERE, '..', 'server.json'), 'utf8'));
const key = createPrivateKey(readFileSync(keyPath));
const pub = createPublicKey(key).export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64');

async function main() {
const live = await (await fetch(`https://${DOMAIN}/.well-known/mcp-registry-auth`)).text();
if (!live.includes(`p=${pub}`)) {
  console.error(`The live /.well-known/mcp-registry-auth does not hold this key's public half (${pub}). Deploy the site first.`);
  return 1;
}
console.log(`Key matches the live proof file. Publishing ${server.name} ${server.version}.`);
if (flag === '--dry-run') return 0;

const timestamp = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
const signed = sign(null, Buffer.from(timestamp), key).toString('hex');
const auth = await fetch(`${REGISTRY}/v0/auth/http`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ domain: DOMAIN, timestamp, signed_timestamp: signed }),
});
const authBody = await auth.json().catch(() => ({}));
if (!auth.ok || !authBody.registry_token) {
  console.error('Authentication failed:', auth.status, JSON.stringify(authBody));
  return 1;
}
const pubRes = await fetch(`${REGISTRY}/v0/publish`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authBody.registry_token}` },
  body: JSON.stringify(server),
});
const out = await pubRes.text();
console.log(pubRes.status, out.slice(0, 2000));
return pubRes.ok ? 0 : 1;
}
// exitCode rather than process.exit(): exiting straight after fetch trips a libuv assertion on Windows.
process.exitCode = await main();
