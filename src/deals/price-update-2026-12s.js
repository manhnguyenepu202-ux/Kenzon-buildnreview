/**
 * 29 December 2026, lot 30: prices checked in Chrome on each brand's US store.
 * Creality Falcon T1 now starts at $1,999 (20W diode); K2 Combo is $499 ($369 without CFS).
 */
export const priceUpdateDec29c = {
  flag: 'prices_2026_12_29c',
  prices: { 'creality-falcon-t1': 1999, 'creality-k2-combo': 499, 'flashforge-ad5x': 359 },
  edits: [
    { table: 'products', slug: 'creality-falcon-t1', field: 'specs', from: '20W diode $2,249 · 20W fibre $2,429 · 40W diode $2,699 · UV $3,599 · MOPA $3,869', to: '20W diode $1,999 · 20W fibre $2,159 · 40W diode $2,549 · UV $3,399 · MOPA $3,654 (29 Dec 2026)' },
    { table: 'products', slug: 'creality-falcon-t1', field: 'summary', from: 'from $2,249', to: 'from $1,999' },
    { table: 'products', slug: 'creality-k2-combo', field: 'summary', from: '$521 ($419 without CFS)', to: '$499 ($369 without CFS)' },
    { table: 'products', slug: 'creality-k2-combo', field: 'specs', from: 'K2 Combo $521 · K2 without CFS $419', to: 'K2 Combo $499 · K2 without CFS $369 (29 Dec 2026)' },
  ],
};
