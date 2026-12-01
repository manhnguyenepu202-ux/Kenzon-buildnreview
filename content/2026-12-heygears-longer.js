// HeyGears + LONGER batch: HeyGears UltraCraft Reflex RS (resin) and LONGER Ray5 (diode laser). Researched 1 December 2026.
// Prices and images: store.heygears.com (US market, USD) and longer.net (USD) product JSON read in a browser on 1 Dec 2026.
// Specs: heygears.com/hardware/Reflex-RS spec table and the LONGER product page. Test results: the sources listed in each article.
// Affiliate: Impact (partner 6833997). HeyGears campaign 53995 (approved 30 Nov 2026), LONGER campaign 52934 (approved 30 Nov 2026).
const impact = (base, url) => `${base}?u=${encodeURIComponent(url)}`;
const heygears = (handle) => impact('https://heygears.pxf.io/c/6833997/3929807/53995', `https://store.heygears.com/products/${handle}`);
const longer = (handle) => impact('https://longertechnologyhongkonglimited.pxf.io/c/6833997/3898580/52934', `https://www.longer.net/products/${handle}`);
const DATE = '2026-12-01 09:00:00';

export default {
  products: [
    {
      slug: 'heygears-reflex-rs',
      name: 'HeyGears UltraCraft Reflex RS',
      brand: 'HeyGears',
      model: 'UltraCraft Reflex RS',
      category: '3d-printers',
      art_type: 'fdm-enclosed',
      tone: '#5e35b1',
      released: 2024,
      price_usd: 499,
      image_url: 'https://cdn.shopify.com/s/files/1/0724/0817/0715/files/RS-3D-PRINTER_a072d4c0-76cb-420b-952d-6c6de224ce89.webp?v=1775202545',
      gallery: [
        'https://cdn.shopify.com/s/files/1/0724/0817/0715/files/ultracraft-reflex-rs-3d-printer-heygears-2.webp?v=1775202545',
        'https://cdn.shopify.com/s/files/1/0724/0817/0715/files/ultracraft-reflex-rs-3d-printer-heygears.webp?v=1775202545',
      ],
      affiliate_url: heygears('ultracraft-reflex-rs-3d-printer'),
      affiliate_label: 'Check price at HeyGears',
      title: 'HeyGears Reflex RS review: pro-grade resin prints in a guided ecosystem',
      summary: 'A Formlabs-style resin printer with an 8K screen, auto leveling, auto resin refill and one-click slicing. $499 on HeyGears’ US store (list $999). Reviewers praise the detail; the catch is a closed, cloud-heavy workflow.',
      verdict: 'Reviewers agree the Reflex RS prints very clean, detailed parts with little tuning: Fauxhammer calls it a resin printer that makes pro printing feel easy, and Tom’s Hardware praises its detail, self-leveling and auto supports. The trade-off is control. Printer, Blueprint slicer and resin are designed as one system, Tom’s Hardware found the software and menus clumsy, and much of the workflow runs through the cloud. At $499 it is now priced close to open resin printers, which makes it a strong pick for miniature and display printing if you like a guided workflow.',
      best_for: 'Miniature and display printers who want consistent results without tuning exposure settings',
      pros: [
        'Very clean, detailed prints (Tom’s Hardware, Fauxhammer)',
        'Factory-leveled, floating-screen auto leveling and automatic resin refill',
        'One-click slicing with good automatic supports',
        'Sturdy build with a flip-up lid (Tom’s Hardware)',
        '$499 on the US store on 1 Dec 2026 (list $999)',
      ],
      cons: [
        'Closed ecosystem: built around HeyGears resins and the Blueprint software',
        'Tom’s Hardware found the slicer workflow and printer menus clumsy',
        'Depends on cloud servers for sending jobs to the wash and cure units',
        'The 900 mL vat takes most of a resin bottle, so switching resin mid-bottle is awkward',
        'Heated vat and pulsing release module cost extra',
      ],
      specs: [
        { label: 'Technology', value: 'LCD (MSLA), 405 nm' },
        { label: 'Build volume', value: '222 × 122 × 228 mm' },
        { label: 'Screen', value: '10.3-inch 8K, 29.7 µm XY pixel' },
        { label: 'Layer thickness', value: '30–100 µm' },
        { label: 'Connectivity', value: 'USB, Wi-Fi' },
        { label: 'Size and weight', value: '380 × 360 × 584 mm, 20 kg' },
        { label: 'Price', value: '$499 · with Pulsing Release Module $1,084.15 · UltraCraft Wash $269 · UltraCraft Cure $449' },
      ],
      scores: { performance: 8.8, quality: 8.6, ease: 7.4, value: 8.2 },
      body: `## What is it?

The UltraCraft Reflex RS is HeyGears’ desktop resin (MSLA) printer. It looks and works like a smaller Formlabs: the printer, the Blueprint slicer and HeyGears resins are designed to work together, so exposure times and supports are set for you.

On 1 December 2026 it costs **$499** on HeyGears’ US store (list $999). The bundle with the Pulsing Release Module and heated resin tank is $1,084.15. The matching UltraCraft Wash is $269 and the UltraCraft Cure is $449.

## What the specs promise

- **10.3-inch 8K screen** with a 29.7 µm XY pixel and a 222 × 122 × 228 mm build volume.
- **Auto assistance**: floating-screen auto leveling, automatic resin refill, and automatic resin heating with the optional heated tank.
- **Speed**: HeyGears quotes an average of 4.5 s per layer with its water-washable PAWW10 resin, and up to 33% faster prints from its motion algorithm. These are HeyGears lab figures.
- **Force sensing**: sensors detect resin residue in the vat and can stop a failed print.

## What reviewers found

**Tom’s Hardware** praised the print detail, self-leveling, the tilt-back lid and the slicer’s automatic supports, and liked that the slicer can send wash and cure settings to the matching units. It did not recommend the printer because of the software: the Blueprint project system felt unintuitive, the printer menus were badly ordered, and job files get long numeric names by default. It also notes the 900 mL vat takes about 90% of a resin bottle, which makes changing resin awkward, and that sending jobs to the wash and cure units goes through the cloud.

**Fauxhammer**, which focuses on miniatures, was much more positive. It describes a well-built machine, sharp output, and auto supports that leave less scarring and cleanup. It notes that HeyGears has since added an **Open Material Mode** in Blueprint for third-party resin settings, which softens the biggest complaint about the closed system.

## Who should buy it

- Miniature painters and display-piece makers who want clean prints without tuning exposure.
- Small sellers who want repeatable results from one resin and one workflow.

## Who should not buy it

- Anyone who likes to tune settings and mix cheap third-party resins: an open printer like the Anycubic Photon Mono M7 Pro gives more freedom.
- Anyone without reliable internet, given how much of the workflow uses the cloud.

## vs rivals

- **vs Anycubic Photon Mono M7 Pro ($459):** similar price, open system, heated vat and auto refill. See [Reflex RS vs Photon Mono M7 Pro](/en/compare/heygears-reflex-rs-vs-anycubic-photon-mono-m7-pro/).
- **vs Elegoo Saturn 4 Ultra 16K:** a bigger, higher-resolution open printer for detail work.

## A note on evidence

We haven't tested the Reflex RS hands-on. This review is based on the official specs and the independent reviews listed below.

## Sources

- [Tom’s Hardware: HeyGears Reflex RS review](https://www.tomshardware.com/3d-printing/heygears-reflex-rs-review) (hands-on)
- [Fauxhammer: HeyGears Reflex RS review](https://www.fauxhammer.com/reviews/heygears-reflex-rs-review-a-resin-printer-that-makes-pro-printing-feel-easy/) (hands-on, miniatures)
- [3DPrint.com: HeyGears Reflex RS review](https://3dprint.com/313255/heygears-reflex-rs-3d-printer-review-an-affordable-production-msla-3d-printer) (hands-on)
- [HeyGears: Reflex RS specs](https://www.heygears.com/hardware/Reflex-RS) (specs)
- [HeyGears US store: Reflex RS](https://store.heygears.com/products/ultracraft-reflex-rs-3d-printer) (price)`,
      published_at: DATE,
      updated_at: DATE,
    },
    {
      slug: 'longer-ray5',
      name: 'LONGER Ray5 (5W/10W/20W)',
      brand: 'LONGER',
      model: 'Ray5',
      category: 'laser-engravers',
      art_type: 'laser-engraver',
      tone: '#ef6c00',
      released: 2022,
      price_usd: 159.99,
      image_url: 'https://cdn.shopify.com/s/files/1/0987/2808/3819/files/longer-laser-ray-5w-10w-20w-engraving-machine.jpg?v=1784183279',
      gallery: [
        'https://cdn.shopify.com/s/files/1/0987/2808/3819/files/longer-laser-ray-10w-engraving-machine.png?v=1784183179',
        'https://cdn.shopify.com/s/files/1/0987/2808/3819/files/longer-laser-ray-20w-engraving-machine-1.jpg?v=1784182656',
      ],
      affiliate_url: longer('longer-ray5-laser-engraver-5w-10w-20w'),
      affiliate_label: 'Check price at LONGER',
      title: 'LONGER Ray5 review: a big-bed diode laser with a touchscreen from $159.99',
      summary: 'An open-frame diode laser with a 3.5-inch touchscreen, Wi-Fi and a roughly 400 × 400 mm work area, sold in 5W ($159.99), 10W ($239.99) and 20W ($359.99) versions. Good value; reviewers flag an unreliable flame sensor and no enclosure.',
      verdict: 'The Ray5 is a lot of laser for the money: a large work area, offline control from a touchscreen, Wi-Fi and an app, and LightBurn and LaserGRBL support. AndroidGuys found the 20W version fast, easy to set up and able to handle wood, acrylic and coloured metal marking. 3DPrintBeginner liked the 5W kit but found the flame-detection sensor did not work and the menus had spelling mistakes. Treat it as a budget open-frame laser: great value if you add your own ventilation and never leave it running unattended.',
      best_for: 'Beginners and hobby sellers who want a big work area on a small budget',
      pros: [
        'From $159.99 (5W) on LONGER’s store on 1 Dec 2026',
        'Roughly 400 × 400 mm (about 15 × 15 in) work area',
        '3.5-inch touchscreen, Wi-Fi, app, USB and microSD for offline jobs',
        'Works with LightBurn and LaserGRBL',
        '20W version cuts and engraves quickly (AndroidGuys)',
      ],
      cons: [
        'The flame-detection sensor did not work in 3DPrintBeginner’s test',
        'Open frame: needs ventilation, goggles and supervision',
        '5W and 10W versions have no limit switches (sold separately)',
        'Air-assist pump and rotary are extra',
        'Touchscreen menus had spelling errors (3DPrintBeginner)',
      ],
      specs: [
        { label: 'Laser', value: 'Diode, 5W / 10W / 20W optical output (interchangeable modules)' },
        { label: 'Work area', value: 'About 400 × 400 mm (15 × 15 in)' },
        { label: 'Max speed', value: 'Up to 24,000 mm/min (listed)' },
        { label: 'Control', value: '3.5-inch touchscreen, Wi-Fi, app, USB, microSD' },
        { label: 'Software', value: 'LightBurn, LaserGRBL, LaserBurn' },
        { label: 'Price', value: '5W $159.99 · 10W $239.99 · 20W $359.99 (Basic Sets); kits with air assist, rotary or IR module cost more' },
      ],
      scores: { performance: 7.6, quality: 7.0, ease: 7.8, value: 8.8 },
      body: `## What is it?

The Ray5 is LONGER’s open-frame diode laser engraver. One frame takes interchangeable laser modules, and it is sold as a 5W, 10W or 20W kit. A 3.5-inch touchscreen lets you run jobs from a microSD card without a computer, and it also connects by Wi-Fi, app and USB.

On 1 December 2026 the Basic Sets cost **$159.99 (5W)**, **$239.99 (10W)** and **$359.99 (20W)** on LONGER’s store. Cutting kits with air assist and a honeycomb bed, rotary kits and IR-module bundles cost more. LONGER notes the 5W and 10W versions have no limit switches.

## What reviewers found

**AndroidGuys** reviewed the 20W version. It found setup simple, the touchscreen easy to use, and the work area of about 15 × 15 inches big enough for most jobs. It handled wood, acrylic, pine board and coloured metal marking. Downsides: focusing with a tension screw can lead to user error, the rotary is a separate purchase, and the open design limits object height without extra risers.

**3DPrintBeginner** reviewed the original 5W kit. It took about an hour to assemble and worked without problems in its tests, but the advertised flame-detection sensor did not work, the Wi-Fi had to be reconnected after every restart, and the menus had spelling errors. Its advice applies to every open-frame laser: never leave it unattended, and use it with good ventilation.

## Which power to choose

- **5W:** engraving wood, leather and coated metal; thin cutting only.
- **10W:** a good middle ground for engraving and cutting thin plywood.
- **20W:** fastest engraving and the best for cutting; this is the version most makers should buy if the budget allows.

## Who should not buy it

- Anyone who needs to engrave glass or clear acrylic: that needs a CO2 laser.
- Anyone working in a shared room without ventilation: look at an enclosed laser like the Creality Falcon A1.

## vs rivals

- **vs Creality CR-Laser Falcon 10W ($205):** a similar-size open frame for a similar price. See [Ray5 vs CR-Laser Falcon 10W](/en/compare/longer-ray5-vs-creality-cr-laser-falcon-10w/).
- **vs Sculpfun S30 Pro Max ($599.99):** more expensive, with automatic air assist and a tighter spot.

## A note on evidence

We haven't tested the Ray5 hands-on. This review is based on LONGER’s listing and the independent reviews below.

## Sources

- [AndroidGuys: Longer Ray5 20W review](https://androidguys.com/reviews/longer-ray5-20w-laser-engraver-review/) (hands-on)
- [3DPrintBeginner: LONGER Ray5 review](https://3dprintbeginner.com/longer-ray5-laser-engraver-review/) (hands-on, 5W)
- [Notebookcheck: Longer Ray5 review](https://www.notebookcheck.net/Longer-RAY5-laser-engraver-review-Smart-laser-with-Wi-Fi.588223.0.html) (hands-on)
- [LONGER store: Ray5](https://www.longer.net/products/longer-ray5-laser-engraver-5w-10w-20w) (price and specs)`,
      published_at: DATE,
      updated_at: DATE,
    },
  ],

  comparisons: [
    {
      slug: 'heygears-reflex-rs-vs-anycubic-photon-mono-m7-pro',
      title: 'HeyGears Reflex RS vs Anycubic Photon Mono M7 Pro: guided or open resin printing?',
      products: ['heygears-reflex-rs', 'anycubic-photon-mono-m7-pro'],
      intro: 'Two resin printers around $460–$500 with auto resin refill. The Reflex RS is a guided, closed ecosystem; the M7 Pro is an open printer.',
      verdict: 'Choose the Reflex RS ($499) if you want consistent detailed prints with one-click slicing and don’t mind HeyGears’ software and resins. Choose the Photon Mono M7 Pro ($459) if you want to use any resin and any slicer and tune settings yourself.',
      updated_at: DATE,
    },
    {
      slug: 'longer-ray5-vs-creality-cr-laser-falcon-10w',
      title: 'LONGER Ray5 vs Creality CR-Laser Falcon 10W: budget big-bed diode lasers',
      products: ['longer-ray5', 'creality-cr-laser-falcon-10w'],
      intro: 'Two open-frame diode lasers with about 400 mm square work areas for around $160–$360.',
      verdict: 'Pick the Ray5 for its touchscreen, Wi-Fi and offline jobs, and the option of a 20W module ($359.99). Pick the CR-Laser Falcon 10W ($205) for a simple, quiet 10W frame with a fine spot and a 400 × 415 mm bed, if you can live without air assist and sensors.',
      updated_at: DATE,
    },
  ],

  guides: [],
};
