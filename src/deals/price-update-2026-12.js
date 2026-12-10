// Ender-3 V3 SE, Adventurer 5M and Kobra X Combo prices, read from each brand's US store in early December 2026.
// scripts/apply-price-update.js applies it once per database. An edit is skipped if its text was changed in /admin.
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const ender = (field, from, to) => p('creality-ender-3-v3-se', field, from, to);
const m5 = (field, from, to) => p('flashforge-adventurer-5m', field, from, to);
const kx = (field, from, to) => p('anycubic-kobra-x-combo', field, from, to);
const cmp = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });

export const priceUpdateDec = {
  flag: 'prices_2026_12_10',
  prices: {
    'creality-ender-3-v3-se': 169,
    'flashforge-adventurer-5m': 239,
    'anycubic-kobra-x-combo': 519,
  },
  edits: [
    ender('title', 'the $199 beginner', 'the $169 beginner'),
    ender('summary', '250 mm/s, $199.', '250 mm/s, $169.'),
    ender('verdict', 'At $179, it is', 'At $169, it is'),
    ender('pros', '$199 on Creality', '$169 on Creality'),
    ender('specs', '"value":"$199', '"value":"$169'),
    ender('body', '**$199** on Creality’s official store on 6 November 2026', '**$169** on Creality’s official store in early December 2026'),
    ender('body', 'A1 mini ($249)', 'A1 mini ($199)'),
    ender('body', 'faster for $120 more', 'faster for $130 more'),
    ender('body', 'For $179, the Ender-3', 'For $169, the Ender-3'),
    p('bambu-lab-a1-mini', 'body', 'creality-ender-3-v3-se/) ($199):** same price,', 'creality-ender-3-v3-se/) ($169):** $30 cheaper,'),
    p('elegoo-centauri-2', 'body', 'Ender-3 V3 SE ($199)', 'Ender-3 V3 SE ($169)'),
    p('anycubic-kobra-4-combo', 'body', 'Ender-3 V3 SE ($179)', 'Ender-3 V3 SE ($169)'),
    cmp('creality-ender-3-v3-se-vs-bambu-lab-a1-mini', 'intro', 'Two popular $199 printers', 'Two popular budget printers'),

    m5('title', 'for $249', 'for $239'),
    m5('summary', 'printer for $249.', 'printer for $239.'),
    m5('verdict', 'At $249 it is', 'At $239 it is'),
    m5('pros', '$249 (list $399)', '$239 (list $399)'),
    m5('specs', '$249 (list $399), 10 Nov 2026', '$239 (list $399), Dec 2026'),
    m5('body', 'On 10 November 2026 Flashforge sells it for **$249**', 'In early December 2026 Flashforge sells it for **$239**'),
    m5('body', 'four colours for $100 more', 'four colours for $110 more'),
    // The Centauri 2 is an open printer; the earlier text wrongly called it enclosed.
    m5('body', 'enclosed CoreXY for $50 more, a better pick if you want to print ABS.', 'open CoreXY with a 350°C hotend and a larger 256 mm bed, for $60 more.'),
    m5('body', 'At $249, the Adventurer', 'At $239, the Adventurer'),
    m5('body', 'the enclosed Centauri 2 or', 'the Centauri 2 or'),
    m5('body', '(price, 10 Nov 2026)', '(price, December 2026)'),
    p('flashforge-ad5x', 'body', '($249):** same frame, single colour, $100 less', '($239):** same frame, single colour, $110 less'),
    cmp('flashforge-adventurer-5m-vs-flashforge-ad5x', 'title', 'worth $100?', 'worth $110?'),
    cmp('flashforge-adventurer-5m-vs-flashforge-ad5x', 'verdict', 'Adventurer 5M ($249)', 'Adventurer 5M ($239)'),
    { table: 'guides', slug: 'best-flashforge-3d-printers', field: 'items', from: 'Benchy for $249', to: 'Benchy for $239' },

    kx('summary', 'seven colours, $469.', 'seven colours, $519.'),
    kx('specs', 'Combo (7 colours) $469 · +1 ACE 2 Pro $688', 'Combo (7 colours) $519 · 11 colours $738'),
    kx('body', 'On 1 November 2026 the US store sells', 'In early December 2026 the US store sells'),
    kx('body', 'for $469** (list $599)', 'for $519** (list $599)'),
    p('anycubic-kobra-4-combo', 'body', 'Kobra X Combo ($469)', 'Kobra X Combo ($519)'),
    cmp('anycubic-kobra-x-combo-vs-anycubic-kobra-4-combo', 'verdict', 'Kobra X Combo ($469)', 'Kobra X Combo ($519)'),
  ],
};
