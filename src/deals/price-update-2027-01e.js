/**
 * Follow-up to price-update-2027-01d (2 January 2027): the LP5 review body still quoted the
 * December Standard Bundle price. Official US store on 2 Jan 2027: Standard $2,499 (list $3,299), All-in-One $3,917.
 */
const p = (slug, field, from, to) => ({ table: 'products', slug, field, from, to });

export const priceUpdateJan02b = {
  flag: 'prices_2027_01_02e',
  prices: {},
  edits: [
    p('laserpecker-lp5', 'body', 'The Standard Bundle is **$2,699** on the official store', 'The Standard Bundle is **$2,499** on the official store'),
    p('laserpecker-lp5', 'body', 'go up to $3,999', 'go up to $3,917'),
    p('laserpecker-lp5', 'body', 'At $2,699 the LP5 makes sense', 'At $2,499 the LP5 makes sense'),
  ],
};
