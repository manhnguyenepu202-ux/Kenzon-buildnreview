/**
 * Follow-up to price-update-2026-12l.js: the Kobra S1 Combo body line is bold in the
 * stored text, so the plain-text edit in 12l did not match. Same fact, read on the
 * official US store on 27 December 2026: Kobra S1 + ACE 2 Pro Combo $459 (list $599).
 */
const e = (table, slug, field, from, to) => ({ table, slug, field, from, to });

export const linkFixDec27b = {
  flag: 'links_2026_12_27b',
  prices: {},
  edits: [
    e('products', 'anycubic-kobra-s1-combo', 'body',
      'On 1 November 2026 the US store sells the Kobra S1 with the newer **ACE 2 Pro for $429** (list $599).',
      'On 27 December 2026 the US store sells the Kobra S1 with the newer **ACE 2 Pro for $459** (list $599).'),
  ],
};
