// LONGER Ray5 and LaserPecker LP2 Plus / LP5 prices, read from each brand's US store on 10 December 2026.
// scripts/apply-price-update.js applies it once per database. An edit is skipped if its text was changed in /admin.
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });

export const priceUpdateLaser = {
  flag: 'prices_2026_12_10b',
  prices: { 'longer-ray5': 179.99, 'laserpecker-lp2-plus': 859, 'laserpecker-lp5': 2699 },
  edits: [
    p('longer-ray5', 'title', 'from $159.99', 'from $179.99'),
    p('longer-ray5', 'summary', '5W ($159.99)', '5W ($179.99)'),
    p('longer-ray5', 'pros', 'From $159.99 (5W) on LONGER’s store on 1 Dec 2026', 'From $179.99 (5W) on LONGER’s store on 10 Dec 2026'),
    p('longer-ray5', 'specs', 'Up to 24,000 mm/min (listed)', 'Up to 10,000 mm/min (5W–20W, listed)'),
    p('longer-ray5', 'specs', '5W $159.99', '5W $179.99'),
    p('longer-ray5', 'body', 'On 1 December 2026', 'On 10 December 2026'),
    p('longer-ray5', 'body', '$159.99 (5W)', '$179.99 (5W)'),
    p('laserpecker-lp2-plus', 'specs', 'Basic $809', 'Basic $859'),
    p('laserpecker-lp2-plus', 'body', '$809', '$859'),
    p('laserpecker-lp5', 'specs', 'Standard bundle $2,429 · All-in-One $3,847', 'Standard bundle $2,699 · All-in-One $3,999'),
    p('laserpecker-lp5', 'body', '$2,429', '$2,699'),
    p('laserpecker-lp5', 'body', '$3,847', '$3,999'),
    { table: 'comparisons', slug: 'laserpecker-lp2-plus-vs-laserpecker-lp2', field: 'title', from: 'worth $260?', to: 'worth it?' },
  ],
};
