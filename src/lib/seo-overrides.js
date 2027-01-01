// Search title and meta description for comparison pages, keyed by slug.
// Only <title>, meta/og description and og:title change; the on-page H1 and intro stay as written.
export const COMPARISON_SEO = {
  'sculpfun-e1-vs-sculpfun-e1-pro': {
    title: "Sculpfun E1 vs E1 Pro: Worth $300 More? (Preview)",
    description: "Sculpfun E1 ($499) vs E1 Pro ($799): same enclosure, camera and 400 × 320 mm bed. Compare power, spot size and cutting claims to see if 21W is worth $300.",
  },
  'sculpfun-e1-pro-vs-sculpfun-sf-a9': {
    title: "Sculpfun E1 Pro vs SF-A9: 21W or 40W? (Preview)",
    description: "Sculpfun E1 Pro ($799) vs SF-A9 ($799.99): enclosed 21W with a camera or open-frame 40W for thick cuts. Compare safety, bed size and cutting evidence first.",
  },
  'sculpfun-e1-vs-xtool-m2': {
    title: "Sculpfun E1 vs xTool M2: Which to Buy? (Preview)",
    description: "Sculpfun E1 vs xTool M2, both from $499: 12W with LightBurn support, or 10W with an optional colour print head. Compare bed size, software and running costs.",
  },
  'bambu-lab-h2d-vs-bambu-lab-h3c': {
    title: 'Bambu H2D vs H3C: Price, Nozzles and Which to Buy',
    description: 'H2D has two nozzles and laser options. H3C swaps nine tools with less color waste. Compare price, specs and build volume to pick the right one.',
  },
  'bambu-lab-h3c-vs-snapmaker-u1': {
    title: 'Bambu H3C vs Snapmaker U1: Is 9 Tools Worth $1,750 More?',
    description: 'H3C ($2,499) or U1 ($749)? Compare tool count, purge waste, build size, heated chamber and soft TPU support to see which toolchanger fits you.',
  },
  'snapmaker-u1-vs-bambu-lab-p1s': {
    title: 'Snapmaker U1 vs Bambu P1S: Which Wastes Less Filament?',
    description: 'The U1 swaps four toolheads; the P1S feeds spools into one nozzle. Compare purge waste, price, build size and enclosure to see who should buy each.',
  },
  'creality-falcon-a1-vs-creality-falcon-a1c': {
    title: 'Creality Falcon A1 vs A1C: $439 or $339 Enclosed Laser?',
    description: 'Falcon A1 ($439) has a 381 × 305 mm bed; the A1C ($339 with camera) is smaller and takes an IR module for metal. Compare size, power and who each suits.',
  },
  'flashforge-creator-5-pro-vs-snapmaker-u1': {
    title: 'Flashforge Creator 5 Pro vs Snapmaker U1: $649 vs $749',
    description: 'Two four-toolhead printers that skip most purge waste. The Creator 5 Pro ($649) adds a heated chamber and filters; the U1 ($749) is more compact. Which fits you?',
  },
  'xtool-s1-vs-xtool-m2': {
    title: 'xTool S1 vs M2: S1 Discontinued, Is the M2 ($499) Enough?',
    description: 'xTool no longer sells the S1 on its US store. Compare it with the M2 ($499): bed size, laser power, cameras and color printing, and which buyers should pick it.',
  },
  'flashforge-ad5x-vs-elegoo-centauri-carbon-2-combo': {
    title: 'Flashforge AD5X vs ELEGOO CC2 Combo: Best 4-Color Under $450',
    description: 'AD5X ($359, open frame) vs Centauri Carbon 2 Combo ($449, enclosed): two four-color CoreXY printers compared on enclosure, camera, ABS printing and price.',
  },
  'elegoo-centauri-2-vs-elegoo-centauri-carbon-2-combo': {
    title: 'ELEGOO Centauri 2 vs Carbon 2: Is the Enclosure Worth It?',
    description: 'Same CoreXY core, 256 mm cube and 350°C hotend. The Centauri 2 costs $299; the Carbon 2 adds an enclosure, camera and lights for ABS and ASA. Which to buy?',
  },
};

// Search title and meta description for best-of guide pages, keyed by slug (H1 and intro unchanged).
export const GUIDE_SEO = {
  'best-bambu-lab-3d-printers': {
    title: 'Best Bambu Lab 3D Printers 2026: P2S, X2D, A1 and H2D Ranked',
    description: 'All 9 Bambu Lab printers ranked, from the $199 A1 mini to the $2,499 H3C. P2S is $449 and X2D $599 in Bambu\u2019s holiday sale to Jan 5. Prices checked Dec 29.',
  },
  'best-3d-scanners': {
    title: 'Best 3D Scanners 2026: 10 Picks From $419 (POP 4, EINSTAR 2)',
    description: 'The best 3D scanners of 2026, from the $419 3DMakerpro Moose to the EINSTAR VEGA. Revopoint POP 4 ($755) is our top pick; EINSTAR 2 drops to $899. Prices checked Dec 29.',
  },
  'best-resin-3d-printers': {
    title: 'Best Resin 3D Printers for Miniatures 2026: Small & 16K Picks',
    description: 'The best resin 3D printers for miniatures: Anycubic Photon Mono M7 Pro ($369), the small Photon Mono 4 ($209), ELEGOO 16K picks and a jewellery printer. Prices checked Dec 29.',
  },
  'best-portable-laser-engravers': {
    title: 'Best Portable Laser Engravers 2026: LaserPecker & xTool F2',
    description: 'The best portable and handheld laser engravers: LaserPecker LP2 Plus ($859), xTool F2 ($1,299), LP4, LP5 for metal and the $199 LP1 Plus. Prices checked Dec 29.',
  },
  'best-pen-plotters': {
    title: 'Best Pen Plotters 2026: A3 Art Plotter & Handwriting Robot',
    description: 'The best pen plotters for 2026: the UUNA TEK iDraw H A3 ($599) for art and calligraphy, and the iAuto (from $2,799) for bulk handwritten letters and envelopes.',
  },
  'best-flashforge-3d-printers': {
    title: 'Best Flashforge 3D Printers 2026: Creator 5 Pro, AD5X, 5M',
    description: 'Flashforge printers ranked from independent reviews: Creator 5 Pro ($649), Creator 5 ($499), AD5X ($359), Adventurer 5M ($259) and 5M Pro ($339).',
  },
};
