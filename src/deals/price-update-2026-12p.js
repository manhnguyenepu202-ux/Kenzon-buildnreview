/**
 * Follow-up to the 28 December 2026 price update: the AD5X award note on the
 * best Flashforge guide still showed the old $349 price (live price $359, checked in Chrome).
 */
export const priceUpdateDec28b = {
  flag: 'prices_2026_12_28b',
  prices: {},
  edits: [
    { table: "guides", slug: "best-flashforge-3d-printers", field: "items", from: "Four-colour CoreXY for $349; the slicer needs patience.", to: "Four-colour CoreXY for $359; the slicer needs patience." },
  ],
};
