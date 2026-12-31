/**
 * 31 December 2026: refresh of pages with search impressions (best-bambu-lab-3d-printers, bambu-lab-h3c review).
 * Bambu's US store redirects visitors from Japan, so Bambu US prices come from BambuHub's daily tracker
 * (Christmas & New Year sale, updated 29 Dec 2026; sale runs 1 Dec 2026 to 5 Jan 2027). The H3C is not in the sale.
 * Snapmaker U1 $699 read on us.snapmaker.com in Chrome on 31 Dec 2026.
 */
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });

export const priceUpdateDec31 = {
  flag: 'prices_2026_12_31',
  prices: { 'bambu-lab-x2d': 599, 'bambu-lab-h2s': 1099, 'bambu-lab-h2d': 1449 },
  edits: [
    p('bambu-lab-x2d', 'title', 'for $589', 'for $599'),
    p('bambu-lab-x2d', 'specs', '$589 (typical $649)', '$599 in the holiday sale to 5 Jan 2027 (typical $649)'),
    p('bambu-lab-x2d', 'body', 'On 3 November 2026 the US store sold it for **$589**.', 'On 29 December 2026 the US store sold it for **$599** in Bambu’s holiday sale, which runs to 5 January 2027.'),
    p('bambu-lab-x2d', 'body', 'For $589 the X2D', 'For $599 the X2D'),
    p('bambu-lab-x2d', 'verdict', 'For $589 (', 'For $599 ('),
    p('bambu-lab-h2s', 'title', 'one nozzle, $1,049', 'one nozzle, $1,099'),
    p('bambu-lab-h2s', 'cons', '$1,049 is more', '$1,099 is more'),
    p('bambu-lab-h2s', 'specs', '$1,049 (typical $1,199)', '$1,099 in the holiday sale to 5 Jan 2027 (typical $1,199)'),
    p('bambu-lab-h2s', 'body', 'On 3 November 2026 the US store sold the base printer for **$1,049**.', 'On 29 December 2026 the US store sold the base printer for **$1,099** in Bambu’s holiday sale, which runs to 5 January 2027.'),
    p('bambu-lab-h2s', 'body', 'two nozzles for $589.', 'two nozzles for $599.'),
    p('bambu-lab-h2s', 'body', '(/en/review/bambu-lab-h2d/) ($1,399)', '(/en/review/bambu-lab-h2d/) ($1,449)'),
    p('bambu-lab-h2d', 'cons', 'Expensive: $1,399,', 'Expensive: $1,449,'),
    p('bambu-lab-h2d', 'specs', '$1,399 (typical $1,549)', '$1,449 in the holiday sale to 5 Jan 2027 (typical $1,549)'),
    p('bambu-lab-h2d', 'body', 'On 3 November 2026 the US store sold the base printer for **$1,399**.', 'On 29 December 2026 the US store sold the base printer for **$1,449** in Bambu’s holiday sale, which runs to 5 January 2027.'),
    p('bambu-lab-h2d', 'body', 'two nozzles and a heated chamber for $589.', 'two nozzles and a heated chamber for $599.'),
    p('bambu-lab-h3c', 'title', 'Bambu Lab H3C review: nine tools, six-second swaps and soft TPU', 'Bambu Lab H3C review: is the $2,499 nine-tool changer worth it?'),
    p('bambu-lab-h3c', 'specs', '$2,499; with Bambu Station cart $2,799', '$2,499 (31 Dec 2026, not in Bambu’s holiday sale); with Bambu Station cart $2,799'),
    p('bambu-lab-h3c', 'summary', '$2,499 and over a metre tall.', '$2,499 (not in Bambu’s holiday sale) and over a metre tall.'),
  ],
  sets: [
    { table: 'guides', slug: 'best-bambu-lab-3d-printers', field: 'intro', value: 'Every current Bambu Lab printer ranked using independent reviews (Tom’s Hardware, CNC Kitchen, How-To Geek, Notebookcheck, The Gadgeteer). Prices are Bambu’s US store prices in its Christmas and New Year sale, which runs to 5 January 2027, as logged by BambuHub’s tracker on 29 December 2026; the H3C is not in the sale.' },
    { table: 'guides', slug: 'best-bambu-lab-3d-printers', field: 'items', value: [
      { slug: 'bambu-lab-p2s', award: 'Best for most people', note: 'Enclosed, easy, Editor’s Choice. $449 in the holiday sale (usually $549).' },
      { slug: 'bambu-lab-x2d', award: 'Best overall', note: 'Dual nozzles, 65°C heated chamber, filtration. $599 (usually $649).' },
      { slug: 'bambu-lab-a1', award: 'Best for beginners', note: 'Full-size, automatic and quiet. $259 (usually $299).' },
      { slug: 'bambu-lab-a2l', award: 'Best large-format value', note: '330 mm bed for $439 (usually $469); needs a sturdy table.' },
      { slug: 'bambu-lab-a1-mini', award: 'Cheapest', note: 'Small, simple and $199 (usually $219).' },
      { slug: 'bambu-lab-p1s', award: 'Cheapest enclosed', note: 'ABS and ASA for $349 (usually $399); older and noisier.' },
      { slug: 'bambu-lab-h2s', award: 'Best for large engineering parts', note: '340 mm wide, 350°C, heated chamber. $1,099 (usually $1,199).' },
      { slug: 'bambu-lab-h2d', award: 'Best with a laser', note: 'Two nozzles plus 10W/40W laser options. $1,449 (usually $1,549).' },
      { slug: 'bambu-lab-h3c', award: 'Best multicolour and TPU', note: 'Nine tools, 6-second swaps. $2,499, not in the sale.' },
    ] },
    { table: 'guides', slug: 'best-bambu-lab-3d-printers', field: 'updated_at', value: '2026-12-31' },
    { table: 'products', slug: 'bambu-lab-h3c', field: 'updated_at', value: '2026-12-31 09:00:00' },
  ],
};
