/**
 * 29 December 2026: refresh of three best-of guides that get search impressions at low positions
 * (best-3d-scanners, best-resin-3d-printers, best-portable-laser-engravers).
 * Prices checked on each brand's US store in Chrome through our /go links on 29 Dec 2026.
 * Whole items lists and intros are replaced (sets) so new picks can be added.
 */
export const priceUpdateDec29 = {
  flag: 'prices_2026_12_29',
  prices: {
    'revopoint-pop-4': 755,
    'einstar-2': 899,
    'einstar-vega': 1599,
    'einstar-rockit': 1519,
    'revopoint-inspire-2': 494,
    'revopoint-pop-3-plus': 557,
    'revopoint-miraco': 1424,
    'revopoint-metroy-pro': 1425,
    'revopoint-mini-2': 746,
    '3dmakerpro-moose': 419,
    'anycubic-photon-mono-m7-pro': 369,
    'anycubic-photon-mono-4': 209,
    'elegoo-saturn-4-ultra-16k': 563,
    'elegoo-mars-5-ultra': 293,
    'nova3d-gem3-max': 1599,
    'laserpecker-lp2-plus': 859,
    'laserpecker-lp4': 1199,
    'laserpecker-lp5': 2699,
    'laserpecker-lp2': 599,
    'laserpecker-lp1-plus': 199,
    'xtool-f2': 1299,
    'xtool-f1-ultra': 2399,
  },
  edits: [],
  sets: [
    { table: 'guides', slug: 'best-3d-scanners', field: 'intro', value: 'We compared ten 3D scanners from Revopoint, EINSTAR and 3DMakerpro using published test results, owner reports and official specs, then picked the best one for each kind of maker. Prices are official US store prices checked on 29 December 2026.' },
    { table: 'guides', slug: 'best-3d-scanners', field: 'items', value: [
      { slug: 'revopoint-pop-4', award: 'Best overall', note: 'Blue lasers, infrared and a battery grip for wireless scanning, now $755.' },
      { slug: 'einstar-2', award: 'Best desk-based all-rounder', note: 'Blue lasers plus infrared for dark and shiny parts, now $899 (was $1,249).' },
      { slug: 'revopoint-inspire-2', award: 'Best budget pick', note: '190 g, $494, and testers loved it for the price.' },
      { slug: 'revopoint-mini-2', award: 'Best for small parts and jewellery', note: 'A 175 g blue-light scanner with 0.02 mm precision for coins and miniatures, $746.' },
      { slug: 'revopoint-metroy-pro', award: 'Best for metal parts', note: 'Blue laser lines and an auto turntable scan shiny steel without spray, $1,425.' },
      { slug: 'einstar-rockit', award: 'Best for mechanical parts', note: 'Blue-laser detail and wireless scanning, now $1,519; needs a strong PC.' },
      { slug: 'einstar-vega', award: 'Best standalone', note: 'Screen, battery and onboard processing, now $1,599.' },
      { slug: 'revopoint-pop-3-plus', award: 'Best for organic shapes', note: 'Detailed geometry and One-click Edit for busts and toys, $557.' },
      { slug: 'revopoint-miraco', award: 'Biggest screen', note: 'A 6-inch 2K touchscreen makes field scanning easy, $1,424.' },
      { slug: '3dmakerpro-moose', award: 'Best colour scans under $500', note: 'Full-colour scans; testers measured parts within 0.04 to 0.13 mm, $419.' },
    ] },
    { table: 'guides', slug: 'best-3d-scanners', field: 'updated_at', value: '2026-12-29' },
    { table: 'guides', slug: 'best-resin-3d-printers', field: 'intro', value: 'The best resin 3D printers for miniatures and small detailed parts, picked from published tests, owner reports and official specs. Prices are official US store prices checked on 29 December 2026; the two ELEGOO picks were sold out that day.' },
    { table: 'guides', slug: 'best-resin-3d-printers', field: 'items', value: [
      { slug: 'anycubic-photon-mono-m7-pro', award: 'Best overall', note: '10.1-inch 14K screen, heated vat and auto refill, $369 and in stock.' },
      { slug: 'anycubic-photon-mono-4', award: 'Best small resin printer', note: '7-inch 10K screen with 17 µm pixels for $209; easy to level.' },
      { slug: 'elegoo-saturn-4-ultra-16k', award: 'Best for fine detail', note: '16K screen, heated vat and AI camera, $563; sold out on ELEGOO US on Dec 29.' },
      { slug: 'elegoo-mars-5-ultra', award: 'Best small printer for beginners', note: 'Tilt release, self-levelling and an AI camera, $293; sold out on Dec 29.' },
      { slug: 'nova3d-gem3-max', award: 'Best for jewellery', note: 'Made for castable resins, $1,599 on NOVA3D US.' },
    ] },
    { table: 'guides', slug: 'best-resin-3d-printers', field: 'updated_at', value: '2026-12-29' },
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'intro', value: 'Portable and handheld laser engravers from LaserPecker and xTool, picked from published tests, owner reports and official specs. Prices are official US store prices checked on 29 December 2026.' },
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'items', value: [
      { slug: 'laserpecker-lp2-plus', award: 'Best overall', note: '10 W diode at 4,000 mm/s that cuts 3 mm plywood, $859.' },
      { slug: 'xtool-f2', award: 'Best for markets and events', note: '15 W diode plus 5 W infrared galvo in a 4.6 kg unit, $1,299.' },
      { slug: 'laserpecker-lp4', award: 'Best offline touchscreen', note: '10 W diode plus 2 W infrared; runs jobs without a phone, $1,199.' },
      { slug: 'laserpecker-lp5', award: 'Best for metal', note: '20 W fibre plus 20 W diode marks steel in seconds, $2,699.' },
      { slug: 'laserpecker-lp2', award: 'Best value engraver', note: '5 W galvo for wood, leather and glass, now $599.' },
      { slug: 'laserpecker-lp1-plus', award: 'Best for beginners', note: 'Pocket-sized and runs from a power bank, $199.' },
    ] },
    { table: 'guides', slug: 'best-portable-laser-engravers', field: 'updated_at', value: '2026-12-29' },
  ],
};
