/**
 * Read on us.snapmaker.com in Chrome on 1 January 2027:
 * Snapmaker U1 $749 (the holiday price of $699 has ended).
 * The store now lists only the Artisan Premium (40W laser), from $2,199; the standard Artisan is gone.
 * Snapmaker Air Purifier $369, sold out.
 */
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const c = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });
const U1 = 'snapmaker-u1';
const ART = 'snapmaker-artisan-3-in-1';
const AP = 'snapmaker-air-purifier';

export const priceUpdateJan01b = {
  flag: 'prices_2027_01_01b',
  prices: { [U1]: 749, [ART]: 2199 },
  edits: [
    p('bambu-lab-x2d', 'body', '(/en/review/snapmaker-u1/) ($699):**', '(/en/review/snapmaker-u1/) ($749):**'),
    p('bambu-lab-h3c', 'body', '(/en/review/snapmaker-u1/) ($699):**', '(/en/review/snapmaker-u1/) ($749):**'),
    c('bambu-lab-h3c-vs-snapmaker-u1', 'title', 'toolchangers at $2,499 and $699', 'toolchangers at $2,499 and $749'),
    p('snapmaker-2-dual-extrusion-module', 'body', '**vs Snapmaker U1 ($699):**', '**vs Snapmaker U1 ($749):**'),
    p(ART, 'specs', 'Artisan from $1,849, Artisan Premium from $2,249', 'Artisan Premium (40W laser) from $2,199 on 1 Jan 2027; the standard Artisan is no longer listed on the US store'),
    p(AP, 'summary', 'with filter-life monitoring.', 'with filter-life monitoring. Sold out on Snapmaker’s US store on 1 January 2027.'),
  ],
};
