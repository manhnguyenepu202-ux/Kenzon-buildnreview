/**
 * Prices read on the official US stores on 27 December 2026 for the product
 * boxes in the "elephant's foot" and "laser wattage" posts (lot 24).
 *
 * Flashforge Adventurer 5M: flashforge.com $259 (was $239; list $399).
 * Unchanged and still matching: Creality Ender-3 V3 SE $169, K2 Pro Combo $749,
 * Falcon A1C $339 (5W $269), Falcon2 40W $639, Falcon2 Pro 22W $849 / 40W $1,279 /
 * 60W $1,899, SCULPFUN S30 Pro Max $589.99, S70 Max $1,599, SF-A9 $799.99.
 */
const e = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const c = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });
const m5 = (field, from, to) => e('flashforge-adventurer-5m', field, from, to);

export const priceUpdateDec27 = {
  flag: 'prices_2026_12_27',
  prices: {
    'flashforge-adventurer-5m': 259,
  },
  edits: [
    m5('title', 'for $239', 'for $259'),
    m5('summary', 'printer for $239.', 'printer for $259.'),
    m5('verdict', 'At $239 it is', 'At $259 it is'),
    m5('pros', '$239 (list $399)', '$259 (list $399)'),
    m5('specs', '$239 (list $399), Dec 2026', '$259 (list $399), 27 Dec 2026'),
    m5('body', 'In early December 2026 Flashforge sells it for **$239**', 'On 27 December 2026 Flashforge sells it for **$259**'),
    m5('body', 'four colours for $110 more', 'four colours for $100 more'),
    m5('body', 'At $239, the Adventurer', 'At $259, the Adventurer'),
    c('flashforge-adventurer-5m-vs-flashforge-ad5x', 'title', 'worth $110?', 'worth $100?'),
    c('flashforge-adventurer-5m-vs-flashforge-ad5x', 'verdict', 'Adventurer 5M ($239)', 'Adventurer 5M ($259)'),
  ],
};
