/**
 * 30 December 2026, lot 32: prices checked in Chrome on BIQU's US store.
 * Panda Sense Pro $78.99 (list $99.99); BMCU-370 assembled $119.99 (DIY kit $88.99).
 */
export const priceUpdateDec30 = {
  flag: 'prices_2026_12_30',
  prices: { 'bigtreetech-panda-sense-pro': 78.99, 'biqu-bmcu-370': 119.99 },
  edits: [
    { table: 'products', slug: 'bigtreetech-panda-sense-pro', field: 'summary', from: 'Home Assistant support, $85.35.', to: 'Home Assistant support, $78.99.' },
    { table: 'products', slug: 'bigtreetech-panda-sense-pro', field: 'specs', from: 'label":"Price","value":"$85.35"', to: 'label":"Price","value":"$78.99 (30 Dec 2026)"' },
    { table: 'products', slug: 'bigtreetech-panda-sense-pro', field: 'body', from: 'It costs **$85.35** on BIQU', to: 'It costs **$78.99** on BIQU' },
    { table: 'products', slug: 'biqu-bmcu-370', field: 'summary', from: '$125.99 assembled', to: '$119.99 assembled' },
    { table: 'products', slug: 'biqu-bmcu-370', field: 'specs', from: 'Assembled $125.99', to: 'Assembled $119.99' },
    { table: 'products', slug: 'biqu-bmcu-370', field: 'body', from: 'It costs **$125.99** assembled', to: 'It costs **$119.99** assembled' },
  ],
};
