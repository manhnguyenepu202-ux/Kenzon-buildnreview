/**
 * Prices read on the official US stores on 26 December 2026 for the product
 * boxes in the "under-extrusion" and "laser engrave wood" posts (lot 23).
 *
 * Creality K2 Combo: store.creality.com $499 (was $521); K2 without CFS $369.
 * Creality Falcon2 Pro: crealityfalcon.com 40W $1,279 (was $1,349), 22W $849.
 * Unchanged and still matching: Flashforge AD5X $359, Snapmaker U1 $699,
 * Creality Falcon A1C $339 (10W; 5W $269), SCULPFUN S30 Pro Max $589.99.
 */
const e = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const c = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });

export const priceUpdateDec26b = {
  flag: 'prices_2026_12_26b',
  prices: {
    'creality-k2-combo': 499,
    'creality-falcon2-pro': 1279,
  },
  edits: [
    e('creality-k2-combo', 'summary', '$521 ($419 without CFS)', '$499 ($369 without CFS)'),
    e('creality-k2-combo', 'verdict', 'for $521', 'for $499'),
    e('creality-k2-combo', 'pros', 'included for $521', 'included for $499'),
    e('creality-k2-combo', 'specs', 'K2 Combo $521 · K2 without CFS $419', 'K2 Combo $499 · K2 without CFS $369'),
    e('creality-k2-combo', 'body', 'K2 Combo for **$521** and the K2 without CFS for **$419**', 'K2 Combo for **$499** and the K2 without CFS for **$369** (checked again 26 December 2026)'),
    c('creality-k2-combo-vs-elegoo-centauri-carbon-2-combo', 'verdict', 'The K2 Combo ($521)', 'The K2 Combo ($499)'),
    e('creality-falcon2-pro', 'verdict', 'At $1,349 for 40W', 'At $1,279 for 40W'),
    e('creality-falcon2-pro', 'summary', 'from $899', 'from $849'),
    e('creality-falcon2-pro', 'specs', '22W $899 · 40W $1,349', '22W $849 · 40W $1,279'),
    e('creality-falcon2-pro', 'body', 'sells the 22W for **$899** and the 40W for **$1,349**', 'sells the 22W for **$849** and the 40W for **$1,279** (checked again 26 December 2026)'),
    c('creality-falcon2-pro-vs-creality-falcon-a1-pro', 'verdict', 'Falcon2 Pro 40W ($1,349)', 'Falcon2 Pro 40W ($1,279)'),
  ],
};
