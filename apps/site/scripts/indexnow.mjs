// Submits new/changed sitemap URLs (vs the previously deployed sitemap) to IndexNow (Bing, Yandex, etc.).
// Usage: node scripts/indexnow.mjs [previous-sitemap.xml]
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const KEY = '113f71f3d2a3e99867f176d234a7e253';
const HOST = 'healthmcp.cc';
const entries = (xml) => new Map([...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1], m[2] ?? '']));

const next = entries(readFileSync(join(root, 'public/sitemap.xml'), 'utf8'));
const prevPath = process.argv[2];
const prev = prevPath && existsSync(prevPath) ? entries(readFileSync(prevPath, 'utf8')) : new Map();
const urlList = [...next].filter(([loc, lastmod]) => prev.get(loc) !== lastmod).map(([loc]) => loc);

if (!urlList.length) {
  console.log('indexnow: no new or changed URLs');
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`indexnow: ${res.status} for ${urlList.length} URL(s)`, urlList);
  if (res.status >= 400) process.exitCode = 1;
}
