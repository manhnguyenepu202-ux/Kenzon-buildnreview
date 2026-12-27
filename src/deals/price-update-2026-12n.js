/**
 * OMTech Polar Lite 55W, read on omtech.com (US) on 27 December 2026:
 * Machine Only $1,899.99, All-in-One $2,199.99. The stored box still showed the
 * November options (Standard $2,199.99 / Rotary $2,299.99 / LightBurn + Rotary $2,499.99).
 */
const e = (table, slug, field, from, to) => ({ table, slug, field, from, to });
const pl = (field, from, to) => e('products', 'omtech-polar-lite-55w', field, from, to);

export const priceUpdateDec27c = {
  flag: 'prices_2026_12_27c',
  prices: {
    'omtech-polar-lite-55w': 1899.99,
  },
  edits: [
    pl('title', 'with autofocus for $2,199', 'with autofocus from $1,899'),
    pl('summary', 'pass-through slot, $2,199.99.', 'pass-through slot, from $1,899.99.'),
    pl('verdict', 'into a desktop box for $2,199.99.', 'into a desktop box from $1,899.99.'),
    pl('pros', '$2,199.99, well below most desktop CO2 rivals', 'From $1,899.99, well below most desktop CO2 rivals'),
    pl('specs', 'Standard $2,199.99 · Rotary $2,299.99 · LightBurn + Rotary $2,499.99', 'Machine Only $1,899.99 · All-in-One $2,199.99 (27 Dec 2026)'),
    pl('body', 'It costs **$2,199.99** on OMTech’s US store on 7 November 2026 (list $2,499.99), $2,299.99 with a rotary, or $2,499.99 with LightBurn and a rotary.',
      'On 27 December 2026 OMTech’s US store sells it for **$1,899.99** as the machine only, or $2,199.99 as the All-in-One bundle.'),
    e('comparisons', 'omtech-polar-lite-55w-vs-creality-falcon2-pro', 'verdict', 'Pick the Polar Lite ($2,199.99)', 'Pick the Polar Lite (from $1,899.99)'),
    e('comparisons', 'xtool-p2s-vs-omtech-polar-lite-55w', 'verdict', 'Choose the Polar Lite ($2,199.99) to save $800', 'Choose the Polar Lite (from $1,899.99) to save about $1,100'),
    e('products', 'xtool-p2s', 'body', '[OMTech Polar Lite 55W](/en/review/omtech-polar-lite-55w/) ($2,199.99)', '[OMTech Polar Lite 55W](/en/review/omtech-polar-lite-55w/) (from $1,899.99)'),
    e('guides', 'best-co2-and-fiber-lasers', 'items', 'built-in cooling for $2,199.99.', 'built-in cooling from $1,899.99.'),
  ],
};
