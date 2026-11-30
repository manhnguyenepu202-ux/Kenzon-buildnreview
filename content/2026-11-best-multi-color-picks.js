// Best multi-color 3D printers (Amazon-sales ordering). Written 30 November 2026.
// Products already exist in other batches; this file only adds the guide.
// Amazon buttons come from src/lib/amazon.js (AMAZON_LINKS), keyed by product slug.
// Nothing here claims our own testing: notes rest on the reviews quoted in each product page and on listing specs.
const DATE = '2026-11-30 10:00:00';

export default {
  guides: [
    {
      slug: 'best-multi-color-3d-printers',
      title: 'The best multi-color 3D printers people are actually buying',
      category: '3d-printers',
      intro:
        'Five multi-color printers, ordered by how many each one sells on Amazon in a typical month. Sales figures come from Amazon listings and are rough, so treat the order as a guide to what buyers choose, not a quality ranking. We have not tested these printers hands-on; the notes lean on independent reviews (Tom’s Hardware, How-To Geek, 3DWithUs, Fabbaloo) and on each listing’s own specs. Prices change often, so check the current price on each page before you buy.',
      items: [
        { slug: 'bambu-lab-p1s', award: 'Most popular enclosed pick', note: 'Enclosed CoreXY that handles ABS and ASA, with up to 16 colours through the AMS. Tom’s Hardware found it noisy, and the AMS wastes filament on colour changes.' },
        { slug: 'bambu-lab-a1', award: 'Best for beginners', note: 'Full-size 256 mm bed, automatic calibration and quiet running. The open frame rules out ABS, and the AMS Lite is wasteful and slows multi-colour prints.' },
        { slug: 'snapmaker-u1', award: 'Best toolchanger for less purge waste', note: 'Four toolheads, so colour changes do not flush plastic through one nozzle the way an AMS or CFS does.' },
        { slug: 'flashforge-creator-5-pro', award: 'Best heated-chamber toolchanger', note: 'How-To Geek printed one model in 12 h 42 min with 62 g of purge, against 19 h 18 min and 128 g on a P1S with AMS. Filament loading is manual and it has no RFID.' },
        { slug: 'creality-k2-pro-combo', award: 'Best for engineering filaments', note: '300 mm cube with a heated chamber and a four-colour CFS. 3DWithUs scored it 4.7, but TPU printing was a problem in Tom’s Hardware testing.' },
      ],
      updated_at: DATE,
    },
  ],
};
