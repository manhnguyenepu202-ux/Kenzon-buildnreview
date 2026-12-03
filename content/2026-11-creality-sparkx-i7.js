// Creality SPARKX i7 Combo. Specs from Amazon US listings (24 November 2026); updated 3 December 2026 with two published reviews
// (The Gadgeteer, FauxHammer). Nothing here claims our own testing. `replace` overwrites the earlier preview row once.
const awin = (mid, url) => `https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=2782134&ued=${encodeURIComponent(url)}`;
const creality = (path) => awin(97013, `https://store.creality.com/${path}`);
const DATE = '2026-11-24 23:00:00';

export default {
  categories: [],
  products: [
    {
      slug: 'creality-sparkx-i7-combo',
      replace: 'sparkx-1203',
      name: 'Creality SPARKX i7 Combo',
      brand: 'Creality',
      model: 'SPARKX i7 Combo',
      category: '3d-printers',
      art_type: 'fdm-open',
      tone: '#455a64',
      released: 2026,
      price_usd: 319,
      image_url: 'https://buildnreview.com/pins/creality-sparkx-i7-combo-photo.jpg',
      gallery: [],
      affiliate_url: creality('collections/3d-printers'),
      affiliate_label: 'Check price at Creality',
      title: 'Creality SPARKX i7 Combo review: easy setup, mixed multicolour results',
      summary: 'A compact bed-slinger with the CFS Lite colour system. Two published reviews praise the easy setup but disagree overall, and one hit jams and colour bleed. We haven’t tested it hands-on.',
      verdict: 'The SPARKX i7 is easy to set up, according to both reviews we read. The Gadgeteer scored it 8/10 after small PLA prints on a unit Creality supplied. FauxHammer rated a pre-release unit 2 out of 5 after multicolour prints with jams, rough surfaces and colour bleed. Buy it for simple, beginner-friendly printing; be cautious if clean multicolour results are the main reason.',
      best_for: 'Beginners who want a compact, easy-to-set-up printer and can accept an open frame and some multicolour tuning',
      pros: [
        'Very easy setup in both published reviews',
        'Automatic bed levelling and a tool-free quick-swap hotend',
        'CFS Lite multicolour system included in the Combo',
        '260 × 260 × 255 mm build volume',
        'Quieter than The Gadgeteer’s reviewer expected (no decibel figure)',
      ],
      cons: [
        'FauxHammer saw repeated pink-filament jams and CFS Lite feed errors',
        'FauxHammer found colour bleed and blamed low default purge settings',
        'Time-lapse did not work in FauxHammer’s pre-release test',
        'Open frame, so it suits PLA and PETG better than warp-prone filaments',
        'Listed “up to 500 mm/s” is a peak claim; neither review gives measured speeds',
        'Several similar Creality listings share the name, so check the exact Combo you buy',
      ],
      specs: [
        { label: 'Type', value: 'Compact open-frame FDM bed-slinger with CFS Lite' },
        { label: 'Build volume', value: '260 × 260 × 255 mm (10.24 × 10.24 × 10 in)' },
        { label: 'Speed', value: 'Up to 500 mm/s (Amazon listing)' },
        { label: 'Extruder', value: 'Direct drive with quick-swap hotend (listing)' },
        { label: 'Smart features', value: '720p AI camera, auto-leveling, AI photo-to-3D printing' },
        { label: 'Setup', value: '95% pre-assembled (listing)' },
        { label: 'Price', value: 'About $319 on Amazon US (list $429), 24 Nov 2026' },
      ],
      scores: { performance: 7.0, quality: 6.8, ease: 8.6, value: 7.8 },
      body: `## What is it?

The SPARKX i7 Combo is a compact Creality printer bundled with the **CFS Lite**, Creality’s smaller four-colour filament system. It has a **260 × 260 × 255 mm** build volume, a direct-drive extruder with a quick-swap hotend, Wi-Fi and a 720p camera.

On 24 November 2026 Amazon US showed the Combo at **$319** against a **$429** list price. Prices change often, so check the current price before you buy.

## A note on evidence

We haven’t tested it hands-on. This page draws on Amazon’s product listings (read 24 November 2026) and two published reviews, read on 3 December 2026:

- **[The Gadgeteer](https://the-gadgeteer.com/2026/01/06/sparkx-i7-color-combo-ai-review-when-3d-printing-stops-feeling-intimidating/)** (January 2026) tested a sample Creality provided free, using PLA and two small test prints.
- **[FauxHammer](https://www.fauxhammer.com/de/?p=35338)** (May 2026, updated September) tested pre-release hardware and software, so retail units on newer firmware may behave differently.

## Setup and ease of use

This is where the two reviews agree. The Gadgeteer went from sealed box to a moving printer in under ten minutes, and FauxHammer called out how little assembly is needed. Calibration and bed levelling are automatic.

## Print quality and multicolour

The Gadgeteer reported a smooth, good-looking test print with freely moving joints, but did not report on multicolour waste or CFS Lite reliability.

FauxHammer went further into colour printing and had more trouble: a pink filament jammed the toolhead repeatedly, a multicolour dragon failed, helmet prints came out rough, and dark colours bled into light ones. The reviewer thinks the default purge setting is too low; raising the purge multiplier in the slicer helps, at the cost of more waste and time. A runout problem that inserted wrong-colour layers was reportedly fixed by later firmware.

## Noise, camera and software

The Gadgeteer found it quieter than expected and said the camera is better for spotting obvious failures than judging detail. FauxHammer could not get time-lapse to work, and noted that some cloud AI features need paid credits.

## Who should not buy it

- Anyone who needs an enclosure for ABS or ASA. See the [Creality K2 Combo](/en/review/creality-k2-combo/) or the [ELEGOO Centauri Carbon 2 Combo](/en/review/elegoo-centauri-carbon-2-combo/).
- Anyone who wants clean multicolour prints without tuning settings.
- Anyone who needs a large bed: 260 mm is a mid-sized volume.

## vs rivals

- **vs [Anycubic Kobra X Combo](/en/review/anycubic-kobra-x-combo/):** a similar compact bed-slinger with multicolour; compare colour count and purge waste.
- **vs [ELEGOO Centauri Carbon 2 Combo](/en/review/elegoo-centauri-carbon-2-combo/):** the Elegoo is enclosed, with a 350°C hotend.
- For other picks, see our [best multicolour 3D printers guide](/en/best/best-multicolor-3d-printers/).

## Final thoughts

The SPARKX i7 Combo makes sense for a first printer where easy setup matters most. If multicolour quality is your priority, expect to adjust purge settings, and check recent owner reports before you buy.

## Sources

- Amazon US product listings for the Creality SPARKX i7 and SPARKX i7 Combo, read 24 November 2026 (specs and price)
- [The Gadgeteer: SPARKX i7 Color Combo AI review](https://the-gadgeteer.com/2026/01/06/sparkx-i7-color-combo-ai-review-when-3d-printing-stops-feeling-intimidating/), read 3 December 2026
- [FauxHammer: SparkX i7 review](https://www.fauxhammer.com/de/?p=35338), read 3 December 2026`,
      published_at: DATE,
      updated_at: '2026-12-03 06:00:00',
    },
  ],
  comparisons: [],
  guides: [],
};
