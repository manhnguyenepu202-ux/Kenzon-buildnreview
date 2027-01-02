/**
 * Sculpfun links, 2 January 2027: every Awin link for Sculpfun (advertiser 48841) now opens
 * Awin's "This link is inactive" page, so the Awin programme is closed for this account.
 * Until there is a working affiliate link, the Check price buttons go straight to the
 * product pages on Sculpfun's official store (no affiliate code).
 */
const e = (slug, from, to) => ({ table: 'products', slug, field: 'affiliate_url', from, to });
const awin = (mid, url) => `https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=2782134&ued=${encodeURIComponent(url)}`;
const sfAwin = (handle) => awin(48841, `https://www.sculpfun.com/products/${handle}`);
const sfStore = (handle) => `https://www.sculpfun.com/products/${handle}`;

export const sculpfunLinkJan02 = {
  flag: 'links_2027_01_02_sculpfun_store',
  prices: {},
  edits: [
    e('sculpfun-s70-max', sfAwin('sculpfun-s70-max-70w-laser-engraver-and-cutting-machine'), sfStore('sculpfun-s70-max-70w-laser-engraver-and-cutting-machine')),
    e('sculpfun-sf-a9', sfAwin('sculpfun-sf-a9-40w-laser-engraver-cutting-machine'), sfStore('sculpfun-sf-a9-40w-laser-engraver-cutting-machine')),
    e('sculpfun-s30-pro-max', sfAwin('sculpfun-s30-pro-max-20w-laser-engraver-rotary-roller-40-40cm-honeycomb-panel'), sfStore('sculpfun-s30-pro-max-20w-laser-engraver-rotary-roller-40-40cm-honeycomb-panel')),
    e('sculpfun-icube-ultra', sfAwin('icube-ultra-portable-laser-engraving-machine'), sfStore('icube-ultra-portable-laser-engraving-machine')),
    e('sculpfun-e1', sfAwin('sculpfun-e1-enclosed-dual-laser-engraving-machine'), sfStore('sculpfun-e1-enclosed-dual-laser-engraving-machine')),
    e('sculpfun-e1-pro', sfAwin('sculpfun-e1-pro-enclosed-dual-laser-engraving-machine'), sfStore('sculpfun-e1-pro-enclosed-dual-laser-engraving-machine')),
  ],
};
