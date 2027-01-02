import { get, run } from '../src/db/index.js';
import { overallScore } from '../src/models/catalog.js';
import { priceUpdate } from '../src/deals/price-update-2026-11.js';
import { priceUpdateFixes } from '../src/deals/price-update-2026-11b.js';
import { scoreUpdate } from '../src/deals/price-update-2026-11c.js';
import { rescore } from '../src/deals/price-update-2026-11d.js';
import { priceUpdateDec } from '../src/deals/price-update-2026-12.js';
import { priceUpdateLaser } from '../src/deals/price-update-2026-12b.js';
import { s1Retired } from '../src/deals/price-update-2026-12c.js';
import { longerLink } from '../src/deals/price-update-2026-12d.js';
import { priceUpdateDec22 } from '../src/deals/price-update-2026-12e.js';
import { priceUpdateDec23 } from '../src/deals/price-update-2026-12f.js';
import { priceUpdateDec24 } from '../src/deals/price-update-2026-12g.js';
import { priceUpdateDec25 } from '../src/deals/price-update-2026-12h.js';
import { priceUpdateDec26 } from '../src/deals/price-update-2026-12i.js';
import { priceUpdateDec26b } from '../src/deals/price-update-2026-12j.js';
import { priceUpdateDec27 } from '../src/deals/price-update-2026-12k.js';
import { linkFixDec27 } from '../src/deals/price-update-2026-12l.js';
import { linkFixDec27b } from '../src/deals/price-update-2026-12m.js';
import { priceUpdateDec27c } from '../src/deals/price-update-2026-12n.js';
import { priceUpdateDec28 } from '../src/deals/price-update-2026-12o.js';
import { priceUpdateDec28b } from '../src/deals/price-update-2026-12p.js';
import { priceUpdateDec29 } from '../src/deals/price-update-2026-12q.js';
import { priceUpdateDec29b } from '../src/deals/price-update-2026-12r.js';
import { priceUpdateDec29c } from '../src/deals/price-update-2026-12s.js';
import { priceUpdateDec30 } from '../src/deals/price-update-2026-12t.js';
import { priceUpdateDec31 } from '../src/deals/price-update-2026-12u.js';
import { priceUpdateJan01 } from '../src/deals/price-update-2027-01.js';
import { priceUpdateJan01b } from '../src/deals/price-update-2027-01b.js';
import { sculpfunLinkJan02 } from '../src/deals/price-update-2027-01c.js';
import { priceUpdateJan02 } from '../src/deals/price-update-2027-01d.js';
import { priceUpdateJan02b } from '../src/deals/price-update-2027-01e.js';

const KEY = { products: 'slug', comparisons: 'slug', guides: 'slug' };

/** Applies each update in src/deals once per database (a settings flag records it). */
export async function applyPriceUpdate({ log = console.log } = {}) {
  for (const { flag, prices, edits = [], sets = [], valueScores = {}, scores: fullScores = {} } of [priceUpdate, priceUpdateFixes, scoreUpdate, rescore, priceUpdateDec, priceUpdateLaser, s1Retired, longerLink, priceUpdateDec22, priceUpdateDec23, priceUpdateDec24, priceUpdateDec25, priceUpdateDec26, priceUpdateDec26b, priceUpdateDec27, linkFixDec27, linkFixDec27b, priceUpdateDec27c, priceUpdateDec28, priceUpdateDec28b, priceUpdateDec29, priceUpdateDec29b, priceUpdateDec29c, priceUpdateDec30, priceUpdateDec31, priceUpdateJan01, priceUpdateJan01b, sculpfunLinkJan02, priceUpdateJan02, priceUpdateJan02b]) {
    if (await get('SELECT skey FROM settings WHERE skey = ?', [flag])) continue;

    let priced = 0;
    for (const [slug, price] of Object.entries(prices)) {
      await run('UPDATE products SET price_usd = ? WHERE slug = ?', [price, slug]);
      priced++;
    }

    for (const [slug, value] of Object.entries(valueScores)) {
      const row = await get('SELECT scores FROM products WHERE slug = ?', [slug]);
      if (!row) continue;
      const scores = { ...JSON.parse(row.scores || '{}'), value };
      await run('UPDATE products SET scores = ?, overall = ? WHERE slug = ?', [JSON.stringify(scores), overallScore(scores), slug]);
    }

    for (const [slug, scores] of Object.entries(fullScores)) {
      await run('UPDATE products SET scores = ?, overall = ? WHERE slug = ?', [JSON.stringify(scores), overallScore(scores), slug]);
    }

    let changed = 0;
    for (const { table, slug, field, from, to } of edits) {
      if (!KEY[table] || !/^[a-z_]+$/.test(field)) continue;
      const row = await get(`SELECT ${field} AS text FROM ${table} WHERE slug = ?`, [slug]);
      if (!row || !String(row.text ?? '').includes(from)) continue;
      await run(`UPDATE ${table} SET ${field} = ? WHERE slug = ?`, [String(row.text).split(from).join(to), slug]);
      changed++;
    }

    // Whole-field replacements, e.g. a guide's full items list.
    for (const { table, slug, field, value } of sets) {
      if (!KEY[table] || !/^[a-z_]+$/.test(field)) continue;
      await run(`UPDATE ${table} SET ${field} = ? WHERE slug = ?`, [typeof value === 'string' ? value : JSON.stringify(value), slug]);
      changed++;
    }

    await run('INSERT INTO settings (skey, svalue) VALUES (?, ?)', [flag, new Date().toISOString()]);
    log(`[prices] ${flag}: updated ${priced} prices and ${changed} text mentions.`);
  }
}
