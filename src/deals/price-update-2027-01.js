/**
 * Read on the official US stores in Chrome on 1 January 2027:
 * Creality Falcon A1 Pro $835 on sale (list $1,099), dual laser kit $1,009.
 * xTool RA2 Pro $269, sold out. Sculpfun E1 Pro $799 (unchanged). xTool F2 Ultra unchanged.
 */
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });
const c = (slug, field, from, to) => ({ table: 'comparisons', slug, field, from, to });
const A1 = 'creality-falcon-a1-pro';
const E1 = 'sculpfun-e1-pro';
const RA = 'xtool-ra2-pro';

export const priceUpdateJan01 = {
  flag: 'prices_2027_01_01',
  prices: { [A1]: 835 },
  edits: [
    p('creality-falcon2-pro', 'body', '**vs Falcon A1 Pro ($1,099):**', '**vs Falcon A1 Pro ($835 on sale):**'),
    p('creality-falcon2-pro-60w', 'body', '**vs Falcon A1 Pro ($1,099):**', '**vs Falcon A1 Pro ($835 on sale):**'),
    p('creality-falcon-t1', 'body', '**vs Falcon A1 Pro ($1,099):**', '**vs Falcon A1 Pro ($835 on sale):**'),
    p('creality-falcon-a1', 'body', '**vs Falcon A1 Pro ($1,099):** 20W, autofocus and a touchscreen for twice the price.', '**vs Falcon A1 Pro ($835 on sale):** 20W, autofocus and a touchscreen for nearly twice the price.'),
    p(A1, 'summary', 'optional 2 W IR head, $1,099.', 'optional 2 W IR head, $835 on sale (list $1,099).'),
    p(A1, 'body', 'It costs **$1,099** on the official store, or $1,239 for the dual-laser kit.', 'On 1 January 2027 it costs **$835** on sale on the official store (list $1,099), or $1,009 for the dual laser kit.'),
    p(A1, 'specs', '$1,099 · dual-laser kit $1,239', '$835 on sale (list $1,099) · dual laser kit $1,009, 1 Jan 2027'),
    p(E1, 'verdict', 'it is $300 cheaper with a bigger bed but no autofocus track record.', 'it has a bigger bed and cost $36 less on 1 January 2027, but has no autofocus track record.'),
    p(E1, 'body', '**vs Creality Falcon A1 Pro ($1,099):**', '**vs Creality Falcon A1 Pro ($835 on sale):**'),
    p(E1, 'pros', '$300 cheaper than the Creality Falcon A1 Pro', 'Bigger bed than the Creality Falcon A1 Pro'),
    p(RA, 'summary', 'on most xTool lasers, $269.', 'on most xTool lasers, $269. Sold out on xTool’s US store on 1 January 2027.'),
    p(RA, 'body', 'It costs **$269** on xTool’s US store on 23 November 2026.', 'It is listed at **$269** on xTool’s US store, where it showed as sold out on 1 January 2027.'),
    p(RA, 'specs', '$269 on xTool’s US store, 23 Nov 2026 (Deluxe sold separately)', '$269 on xTool’s US store, sold out 1 Jan 2027 (Deluxe sold separately)'),
    c('creality-falcon2-pro-vs-creality-falcon-a1-pro', 'verdict', 'Choose the A1 Pro ($1,099)', 'Choose the A1 Pro ($835 on sale)'),
    c('sculpfun-e1-pro-vs-creality-falcon-a1-pro', 'intro', 'The E1 Pro is newer and $300 cheaper.', 'The E1 Pro is newer and has the bigger bed; the A1 Pro has more independent testing.'),
    c('sculpfun-e1-pro-vs-creality-falcon-a1-pro', 'verdict', 'Choose the Falcon A1 Pro ($1,099)', 'Choose the Falcon A1 Pro ($835 on sale)'),
  ],
};
