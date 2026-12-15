#!/usr/bin/env node
/**
 * submit-indexnow.mjs — Push URLs to IndexNow (Bing, Yandex, DuckDuckGo, etc.)
 *
 * Usage:
 *   npm run indexnow                  # submits all URLs from dist/sitemap.xml
 *   npm run indexnow -- /groups /zh/xchat-groups   # submits specific paths
 *
 * Prerequisite:
 *   The key file public/7c8f4b2a9d1e4053a6c2f8e1b4d7a903.txt must already be
 *   deployed live at https://xchat.directory/7c8f4b2a9d1e4053a6c2f8e1b4d7a903.txt.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'xchat.directory';
const SITE = `https://${HOST}`;
const KEY = '7c8f4b2a9d1e4053a6c2f8e1b4d7a903';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITEMAP_PATH = join(__dirname, '..', 'dist', 'sitemap.xml');

function normalizeUrl(input) {
  if (input.startsWith('http://') || input.startsWith('https://')) return input;
  return `${SITE}${input.startsWith('/') ? '' : '/'}${input}`;
}

function loadUrlsFromSitemap() {
  if (!existsSync(SITEMAP_PATH)) {
    console.error('[indexnow] dist/sitemap.xml not found. Run `npm run build` first, or pass URLs as arguments.');
    process.exit(1);
  }
  const xml = readFileSync(SITEMAP_PATH, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const cliArgs = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const urlList = cliArgs.length > 0 ? cliArgs.map(normalizeUrl) : loadUrlsFromSitemap();

if (urlList.length === 0) {
  console.error('[indexnow] No URLs to submit.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`[indexnow] Submitting ${urlList.length} URL(s) to ${ENDPOINT}...`);

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

if (res.ok) {
  console.log(`[indexnow] Success (HTTP ${res.status}). Bing & IndexNow partners queued ${urlList.length} URL(s).`);
} else {
  const body = await res.text().catch(() => '');
  console.error(`[indexnow] Failed (HTTP ${res.status}): ${body}`);
  process.exit(1);
}
