// xTool S1: no longer listed on xTool's US store on 10 December 2026 (its product URL redirects to the M2).
// Marks the S1 as no longer listed and sends its buyers to the M2.
// scripts/apply-price-update.js applies it once per database. An edit is skipped if its text was changed in /admin.
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const s1 = (field, from, to) => p('xtool-s1', field, from, to);
const cmp = (field, from, to) => ({ table: 'comparisons', slug: 'xtool-s1-vs-xtool-m2', field, from, to });
const guide = (from, to) => ({ table: 'guides', slug: 'best-xtool-laser-engravers', field: 'items', from, to });
const link = (handle) => `https://xtool.pxf.io/c/6833997/1830359/21846?u=${encodeURIComponent(`https://www.xtool.com/products/${handle}`)}`;
const NOTE = '> **Update, 10 December 2026:** the S1 is no longer listed on xTool’s US store, and its product page now opens the [xTool M2](/en/review/xtool-m2/). Some retailers may still sell remaining bundles. The review below is kept for owners and for anyone considering leftover or used stock; its prices are from 10 November 2026.\n\n';

export const s1Retired = {
  flag: 'xtool_s1_retired_2026_12_10',
  prices: { 'xtool-s1': null },
  edits: [
    s1('affiliate_url', link('xtool-s1-laser-cutter'), link('xtool-m2-color-craft-laser-cutter-engraver')),
    s1('affiliate_label', 'Check price at xTool', 'See the xTool M2 instead'),
    s1('featured', '1', '0'),
    s1('title', 'the enclosed 40W diode laser that needs no goggles', 'no longer on xTool’s US store'),
    s1('summary', 'A Class 1 enclosed 40W diode laser with a 498 × 319 mm bed, now $1,448.', 'No longer listed on xTool’s US store. A Class 1 enclosed 40W diode laser with a 498 × 319 mm bed.'),
    s1('verdict', 'The S1 puts', 'The S1 is no longer listed on xTool’s US store (10 December 2026). It puts'),
    s1('verdict', 'At $1,448 for the 40W basic bundle it is a strong, safe home-workshop laser.', 'If you find leftover stock, it is still a strong, safe home-workshop laser; for a new enclosed xTool, look at the M2.'),
    s1('specs', '$1,448 for 40W Basic (list $2,199); 20W Basic $1,299, 10 Nov 2026', 'Not listed on xTool’s US store, 10 Dec 2026 (40W Basic was $1,448 on 10 Nov)'),
    s1('body', '## What is it?', `${NOTE}## What is it?`),
    s1('body', 'On 10 November 2026 xTool sells', 'On 10 November 2026 xTool sold'),
    s1('body', 'and at today’s price it is easier to forgive.', 'and it was easier to forgive at the 10 November price.'),
    cmp('intro', 'Both are enclosed diode lasers.', 'The S1 is no longer listed on xTool’s US store (10 December 2026). Both are enclosed diode lasers.'),
    cmp('verdict', 'Buy the S1 (from $1,299) for', 'Pick the S1, if you can still find stock, for'),
    guide('Best enclosed diode', 'Previous model'),
    guide('Class 1 safety and a 498 × 319 mm bed. From $1,299.', 'No longer listed on xTool’s US store (10 Dec 2026). Class 1 safety and a 498 × 319 mm bed.'),
    p('xtool-m2', 'body', 'look at the [xTool S1](/en/review/xtool-s1/) or [P2S](/en/review/xtool-p2s/)', 'look at the [xTool P2S](/en/review/xtool-p2s/)'),
    p('xtool-m2', 'body', '($1,448 for 40W):', '(no longer on xTool’s US store):'),
    p('xtool-p2s', 'body', 'the [S1](/en/review/xtool-s1/) is enough.', 'the [M2](/en/review/xtool-m2/) is enough.'),
    p('xtool-p2s', 'body', '($1,448):', '(no longer on xTool’s US store):'),
  ],
};
