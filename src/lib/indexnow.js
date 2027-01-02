// IndexNow: tells Bing and other participating engines which pages are new or changed.
// Runs after startup (every deploy) and every 6 hours (for edits made in Admin).
// Google does not take part in IndexNow; it reads /sitemap.xml.
import crypto from 'node:crypto';
import config from '../config.js';
import { all, get, run, now } from '../db/index.js';

const KEY = '16f10ac38a13b879b0044a9219978ffd';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const EVERY = 6 * 60 * 60 * 1000;
let busy = false;
export const AGENT = 'BuildNReview-IndexNow';

const sha = (s) => crypto.createHash('sha1').update(s).digest('hex');

// Only the parts a search engine cares about, so menus and assets don't count as a change.
export function signature(html) {
  const title = html.match(/<title>[\s\S]*?<\/title>/i)?.[0] || '';
  const desc = html.match(/<meta name="description"[^>]*>/i)?.[0] || '';
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0] || '';
  const text = main.replace(/<(script|style|form)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return sha(title + desc + text);
}

const local = async (path) => {
  // Read through the public address: the host does not expose the app on a local port.
  const res = await fetch(`${config.siteUrl}${path}`, { redirect: 'manual', headers: { 'User-Agent': AGENT }, signal: AbortSignal.timeout(20000) });
  return res.status === 200 ? res.text() : null;
};

async function saveStatus(status) {
  const value = JSON.stringify({ at: now(), ...status });
  await run('DELETE FROM settings WHERE skey = ?', ['indexnow_last']);
  await run('INSERT INTO settings (skey, svalue) VALUES (?, ?)', ['indexnow_last', value]);
}

export const lastStatus = async () => JSON.parse((await get('SELECT svalue FROM settings WHERE skey = ?', ['indexnow_last']))?.svalue || '{}');

export async function submitChanged({ dryRun = false } = {}) {
  if (busy) return null;
  busy = true;
  try {
    const sitemap = await local('/sitemap.xml');
    if (!sitemap) throw new Error('sitemap not readable');
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const known = new Map((await all('SELECT url_hash, sig FROM indexnow')).map((r) => [r.url_hash, r.sig]));
    const changed = [];
    for (const url of urls) {
      const html = await local(new URL(url).pathname);
      if (!html) continue;
      const row = { url, id: sha(url), sig: signature(html) };
      if (known.get(row.id) !== row.sig) changed.push(row);
    }
    if (!changed.length || dryRun) return { total: urls.length, changed: changed.length };

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(config.siteUrl).host,
        key: KEY,
        keyLocation: `${config.siteUrl}/${KEY}.txt`,
        urlList: changed.map((c) => c.url).slice(0, 10000),
      }),
      signal: AbortSignal.timeout(30000),
    });
    const result = { total: urls.length, changed: changed.length, http: res.status };
    await saveStatus(result);
    // 200 = received, 202 = received, key check pending. Anything else is retried next run.
    if (res.status === 200 || res.status === 202) {
      for (const c of changed) {
        await run('DELETE FROM indexnow WHERE url_hash = ?', [c.id]);
        await run('INSERT INTO indexnow (url_hash, sig) VALUES (?, ?)', [c.id, c.sig]);
      }
    }
    return result;
  } finally {
    busy = false;
  }
}

export function startIndexNow() {
  if (!config.siteUrl.startsWith('https://')) return; // never submit from a local copy
  const job = () => submitChanged()
    .then((r) => r && console.log('[indexnow]', r))
    .catch((err) => {
      console.error('[indexnow] failed:', err.message);
      return saveStatus({ error: `${err.message} ${err.cause?.code || ''}`.trim() }).catch(() => {});
    });
  setTimeout(job, 30000).unref();
  setInterval(job, EVERY).unref();
}
