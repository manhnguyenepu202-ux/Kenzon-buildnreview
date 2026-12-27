/**
 * Link and price fixes read on the official US stores on 27 December 2026 (lot 24 check).
 *
 * Anycubic Kobra S1 Combo: the old product URL (kobra-s1-combo) now redirects to
 * "Kobra S1 + ACE 2 Pro Combo" (kobra-s1-ace-2-pro-combo), the same bundle, $459 (list $599).
 * The affiliate link now points straight at that page, with the same Awin code.
 * Sculpfun iCube Ultra: single 12W $349 (list $599), dual 12W + 1.2W IR $549 (list $799).
 * xTool S1 is unchanged here: it was marked as no longer listed on 10 December (price-update-2026-12c).
 */
const e = (table, slug, field, from, to) => ({ table, slug, field, from, to });
const awin = (mid, url) => `https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=2782134&ued=${encodeURIComponent(url)}`;
const anycubic = (handle) => awin(129417, `https://us.anycubic3d.com/products/${handle}`);
const ks1 = (field, from, to) => e('products', 'anycubic-kobra-s1-combo', field, from, to);
const ic = (field, from, to) => e('products', 'sculpfun-icube-ultra', field, from, to);

export const linkFixDec27 = {
  flag: 'links_2026_12_27',
  prices: {
    'anycubic-kobra-s1-combo': 459,
    'sculpfun-icube-ultra': 349,
  },
  edits: [
    // Anycubic Kobra S1 Combo
    ks1('affiliate_url', anycubic('kobra-s1-combo'), anycubic('kobra-s1-ace-2-pro-combo')),
    ks1('title', 'now $429', 'now $459'),
    ks1('summary', 'now $429 with ACE 2 Pro', 'now $459 with ACE 2 Pro'),
    ks1('verdict', 'At $429 with the newer ACE 2 Pro', 'At $459 with the newer ACE 2 Pro'),
    ks1('pros', 'Now $429 with ACE 2 Pro', 'Now $459 with ACE 2 Pro'),
    ks1('specs', '$429 with ACE 2 Pro (list $599)', '$459 with ACE 2 Pro (list $599), 27 Dec 2026'),
    ks1('body', 'On 1 November 2026 the US store sells the Kobra S1 with the newer ACE 2 Pro for $429 (list $599).', 'On 27 December 2026 the US store sells the Kobra S1 with the newer ACE 2 Pro for $459 (list $599).'),
    ks1('body', 'At $429, the Kobra S1 Combo', 'At $459, the Kobra S1 Combo'),
    ks1('body', 'https://us.anycubic3d.com/products/kobra-s1-combo)', 'https://us.anycubic3d.com/products/kobra-s1-ace-2-pro-combo)'),
    e('products', 'anycubic-kobra-s1-max', 'body', 'vs Kobra S1 Combo ($429)', 'vs Kobra S1 Combo ($459)'),
    e('products', 'bambu-lab-p1s', 'body', '(/en/review/anycubic-kobra-s1-combo/) ($429)', '(/en/review/anycubic-kobra-s1-combo/) ($459)'),
    e('products', 'flashforge-adventurer-5m-pro', 'body', '(/en/review/anycubic-kobra-s1-combo/) ($429)', '(/en/review/anycubic-kobra-s1-combo/) ($459)'),
    e('comparisons', 'anycubic-kobra-s1-combo-vs-bambu-lab-p1s', 'intro', 'for $429', 'for $459'),

    // Sculpfun iCube Ultra
    ic('summary', 'from $299; $499 with a 1.2 W IR module', 'from $349; $549 with a 1.2 W IR module'),
    ic('verdict', 'At $299 it is', 'At $349 it is'),
    ic('specs', '12W $299 · dual 12W + 1.2W IR $499', '12W $349 · dual 12W + 1.2W IR $549 (27 Dec 2026)'),
    ic('body', 'It costs **$299** on the official store for the 12W version (list $599), or **$499** for the dual-laser version.', 'On 27 December 2026 it costs **$349** on the official store for the 12W version (list $599), or **$549** for the dual-laser version (list $799).'),
    ic('body', 'a much bigger 400 × 320 mm bed and a camera, for $200 more.', 'a much bigger 400 × 320 mm bed and a camera.'),
    ic('body', 'and the $299 price is hard to beat.', 'and the $349 price is hard to beat.'),
    e('comparisons', 'sculpfun-icube-ultra-vs-creality-falcon-a1c', 'verdict', 'Pick the iCube Ultra ($299)', 'Pick the iCube Ultra ($349)'),
    e('guides', 'best-budget-laser-engravers', 'items', '12W, autofocus and smoke filter for $299.', '12W, autofocus and smoke filter for $349.'),
    e('products', 'xtool-s1', 'body', '(/en/review/sculpfun-icube-ultra/) ($299)', '(/en/review/sculpfun-icube-ultra/) ($349)'),
  ],
};
