// Affiliate link fix, 22 Dec 2026: the store link in the LONGER Ray5 review now goes through /go/.
// scripts/apply-price-update.js applies it once per database. An edit is skipped if its text was changed in /admin.
export const longerLink = {
  flag: 'price_update_2026_12d',
  prices: {},
  edits: [{ table: 'products', slug: 'longer-ray5', field: 'body', from: '[LONGER store: Ray5](https://www.longer.net/products/longer-ray5-laser-engraver-5w-10w-20w)', to: '[LONGER store: Ray5](/go/longer-ray5)' }],
};
