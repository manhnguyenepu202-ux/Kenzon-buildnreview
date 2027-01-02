/**
 * Read on each brand's official US store in Chrome on 2 January 2027 (lot 36 blog posts):
 * Creality K2 Plus Combo (1 CFS) $1,199 (list $1,499; the $1,099 sale has ended; Combo V2 with CFS 2 $1,318, sold out).
 * LaserPecker LP5 Standard $2,499 (list $3,299), All-in-One $3,917. LP4 Standard $1,149 (list $1,999), Business $1,899.
 * LaserPecker LX2 20W Standard $1,399, 40W Standard $1,849. LP2 Plus $859, LP2 $599, LP1 Plus $199 (unchanged).
 * Creality Falcon A1C (AI camera listing) 5W $299, 10W $399 (the $269 / $339 holiday prices have ended).
 * Unchanged: Snapmaker U1 $749, xTool F2 $1,299, xTool F1 Ultra $2,399.
 * ELEGOO Centauri Carbon 2 Combo $449, listed as sold out on elegoo.com (price unchanged, not edited).
 */
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const c = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });
const A1C = 'creality-falcon-a1c';

export const priceUpdateJan02 = {
  flag: 'prices_2027_01_02d',
  prices: {
    'creality-k2-plus-combo': 1199,
    'laserpecker-lp5': 2499,
    'laserpecker-lp4': 1149,
    'laserpecker-lx2': 1399,
    [A1C]: 399,
  },
  edits: [
    p('laserpecker-lp5', 'specs', 'Standard bundle $2,699 · All-in-One $3,999', 'Standard bundle $2,499 · All-in-One $3,917 (2 Jan 2027)'),
    p('laserpecker-lp4', 'specs', 'Standard $1,039 · All-in-One $1,919', 'Standard $1,149 · Business $1,899 (2 Jan 2027)'),
    p('laserpecker-lp4', 'body', 'Standard Bundle costs **$1,039** at the ti', 'Standard Bundle costs **$1,149** at the ti'),
    p('laserpecker-lx2', 'specs', '20 W from $1,299 · 40 W from $1,799', '20 W from $1,399 · 40 W from $1,849 (2 Jan 2027)'),
    p('laserpecker-lx2', 'body', 'Standard Bundle costs **$1,299** on the of', 'Standard Bundle costs **$1,399** on the of'),
    p('laserpecker-lx2', 'body', '99) and the 40 W bundle $1,799 at the time', '99) and the 40 W bundle $1,849 at the time'),
    p('laserpecker-lx2', 'body', '## Price and value\n\n$1,299 for a Class', '## Price and value\n\n$1,399 for a Class'),
    p(A1C, 'specs', 'With AI camera: 5W $269 · 10W $339 (28 Dec 2026)', 'With AI camera: 5W $299 · 10W $399 (2 Jan 2027)'),
    p(A1C, 'body', 'On 28 December 2026 Creality’s US store sells the AI-camera versions for **$269** (5W) and **$339** (10W).', 'On 2 January 2027 Creality’s US store sells the AI-camera versions for **$299** (5W) and **$399** (10W).'),
    p(A1C, 'body', 'the A1C 10W with camera ($339) is the version to buy', 'the A1C 10W with camera ($399) is the version to buy'),
    p(A1C, 'summary', 'from $269.', 'from $299.'),
    p(A1C, 'pros', 'Fully enclosed Class 1 from $269', 'Fully enclosed Class 1 from $299'),
    p('creality-falcon-a1', 'body', '- **vs Falcon A1C ($269–$339):**', '- **vs Falcon A1C ($299–$399):**'),
    p('sculpfun-icube-ultra', 'body', 'Creality Falcon A1C ($269–$339)', 'Creality Falcon A1C ($299–$399)'),
    c('creality-falcon-a1-vs-creality-falcon-a1c', 'verdict', 'Pick the A1C 10W with camera ($339)', 'Pick the A1C 10W with camera ($399)'),
    c('sculpfun-icube-ultra-vs-creality-falcon-a1c', 'verdict', 'Pick the Falcon A1C ($269–$339)', 'Pick the Falcon A1C ($299–$399)'),
  ],
  sets: [
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'items', value: [
      { slug: 'laserpecker-lp2-plus', award: 'Best overall', note: '10 W diode at 4,000 mm/s that cuts 3 mm plywood, $859.' },
      { slug: 'xtool-f2', award: 'Best for markets and events', note: '15 W diode plus 5 W infrared galvo in a 4.6 kg unit, $1,299.' },
      { slug: 'laserpecker-lp4', award: 'Best offline touchscreen', note: '10 W diode plus 2 W infrared; runs jobs without a phone, $1,149.' },
      { slug: 'laserpecker-lp5', award: 'Best for metal', note: '20 W fibre plus 20 W diode marks steel in seconds, $2,499.' },
      { slug: 'laserpecker-lp2', award: 'Best value engraver', note: '5 W galvo for wood, leather and glass, now $599.' },
      { slug: 'laserpecker-lp1-plus', award: 'Best for beginners', note: 'Pocket-sized and runs from a power bank, $199.' },
    ] },
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'intro', value: 'Portable and handheld laser engravers from LaserPecker and xTool, picked from published tests, owner reports and official specs. Prices are official US store prices checked on 29 December 2026; LP4 and LP5 rechecked on 2 January 2027.' },
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'updated_at', value: '2027-01-02' },
  ],
};
