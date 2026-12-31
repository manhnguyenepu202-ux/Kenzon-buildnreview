---
title: How to choose a 3D scanner: structured light vs laser vs photogrammetry (2026)
strapline: Accuracy versus resolution, object size, tracking markers, dark and shiny parts, software and export, explained with the specs Revopoint, EINSTAR and 3DMakerpro publish.
description: How to choose a 3D scanner: structured light vs laser vs photogrammetry, accuracy vs resolution, object size, markers, shiny parts and software, plus picks.
date: 2026-12-24
topic: Buying advice
cover: revopoint-pop-4
related: revopoint-pop-4, 3dmakerpro-moose-lite, revopoint-mini-2, einstar-2, revopoint-metroy-pro, revopoint-miraco
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these scanners hands-on. Specs and prices come from the official Revopoint, EINSTAR and 3DMakerpro store pages, checked December 23–24, 2026.*

**How do you choose a 3D scanner?** Start with the **size of the objects** you will scan, then the **surface**: structured light scanners are fast and easy on matte, textured objects; blue laser line scanners give the best detail and handle dark or shiny parts, but usually need tracking markers; photogrammetry uses only a camera and suits large objects when accuracy matters less. After that, compare **accuracy** (how true the shape is), not just resolution, and check the software exports STL or 3MF for printing.

For the scan-to-print workflow, read [how to 3D scan an object and 3D print it](/en/blog/how-to-3d-scan-and-print-an-object/). For ranked picks, see our [best 3D scanners](/en/best/best-3d-scanners/).

> **Quick answer**
> - **Small budget, mid-size objects, no markers:** [3DMakerpro Moose Lite](/en/review/3dmakerpro-moose-lite/), from $239
> - **One scanner that does laser and structured light:** [Revopoint POP 4](/en/review/revopoint-pop-4/), from $755
> - **Small, detailed parts:** [Revopoint MINI 2](/en/review/revopoint-mini-2/), from $746
> - **Shiny and dark parts without spray:** [EINSTAR 2](/en/review/einstar-2/), $1,249
> - **Highest listed accuracy for measurement:** [Revopoint MetroY Pro](/en/review/revopoint-metroy-pro/), $1,425
> - **No computer while scanning:** [Revopoint MIRACO](/en/review/revopoint-miraco/), from $1,424

![Revopoint POP 4 3D scanner](https://cdn.shopify.com/s/files/1/0538/9533/2027/files/POP43DScanner-EN_4afeefae-be4d-4f09-bcd3-01d8df462980.jpg?v=1797322302)

## Structured light vs laser vs photogrammetry

| | Structured light | Laser line | Photogrammetry |
|---|---|---|---|
| How it works | Projects a pattern (infrared or blue) and reads how it bends | Projects blue laser lines and triangulates them | Matches features across many photos |
| Best for | Fast scans of matte, textured objects, people, mid-size parts | Fine detail, mechanical parts, dark and shiny surfaces | Large objects, buildings, outdoor scenes |
| Markers | Often optional on textured objects | Usually required (some models can use features) | Not used; needs good texture and light |
| Dark or shiny parts | Often needs scanning spray | Often works without spray | Struggles; needs spray or diffuse light |
| Equipment | Dedicated scanner | Dedicated scanner | A camera or phone plus software |

**Structured light** scanners such as the Revopoint POP 3 Plus (infrared), the MINI 2 (blue) and the 3DMakerpro Moose Lite (near-infrared) capture a whole patch at once, so they feel quick and forgiving.

**Laser line** scanners project crossed or parallel blue lines. The EINSTAR 2 lists "17 Blue Laser Parallel Lines", and the MetroY Pro up to 34 cross lines. Lasers capture sharper edges and handle tricky surfaces, but they read only where the lines fall, and most need markers to know where they are.

**Hybrid** scanners combine both: the POP 4 has a blue laser plus two structured light modes, and the EINSTAR 2 and Rockit add an infrared VCSEL mode for large objects.

**Photogrammetry** needs no scanner, only dozens of overlapping photos and processing software. It is the cheapest way to capture a car or a statue, but exact dimensions are hard to get and shiny or plain surfaces confuse it.

## Accuracy vs resolution

These two numbers are not the same, and spec sheets mix them.

- **Accuracy** is how close the scanned shape is to the real object. Revopoint lists **single-frame accuracy** (one capture) and, on newer models, **volumetric accuracy**, which grows with object length.
- **Resolution** or **point distance** is how close together the measured points are. Fine point spacing shows small detail but does not guarantee correct overall size.

Revopoint's volumetric formula makes the difference concrete. For the MetroY Pro it is "0.02 mm + 0.04 mm × L (m)". **Our math:** for a 500 mm part, 0.02 + 0.04 × 0.5 = **0.04 mm**. For the POP 4's laser mode ("0.03 mm + 0.05 mm × L (m)"), the same part gives **0.055 mm**.

EINSTAR's pages for the EINSTAR 2, Rockit and VEGA list resolution but no accuracy figure. Treat a missing number as unknown, not as poor.

**What you need:** for display copies and cosplay, 0.1 mm is plenty. For parts that must fit, buy the best listed accuracy you can afford, and still check critical holes with calipers.

## Match the scanner to object size

Every scanner has a sweet spot set by its working distance and field of view.

| Scanner | Technology (as listed) | Listed accuracy | Working distance | Object size listed | Price checked |
|---|---|---|---|---|---|
| 3DMakerpro Seal Lite | Blue structured light | 0.02 mm | 180–280 mm | 10–300 mm | $215 (sale) |
| 3DMakerpro Moose Lite | NIR structured light | 0.05 mm | 150–400 mm | 15–1,500 mm | $239 / $275 / $413 |
| Revopoint INSPIRE 2 | IR structured light + IR laser | 0.05 mm (single frame) | 200–400 mm | 20 mm to 2 m | $494 / $566 |
| Revopoint POP 3 Plus | IR structured light | 0.08 mm | 150–400 mm | 20 mm to 2 m | $557 / $647 |
| Revopoint MINI 2 | Blue structured light | 0.05 mm | 120–250 mm | From 10 mm | $746 / $836 |
| Revopoint POP 4 | Blue laser + NIR + VCSEL | 0.03 mm (laser) | 170–800 mm | 10 mm to 2 m | $755 / $872 |
| 3DMakerpro Toucan | Phase-shift, blue laser source | ≤0.03 mm (small) | 200–1,000 mm | 15–4,000 mm | $1,199 / $1,319 |
| EINSTAR 2 | Blue laser + IR VCSEL | Not listed | 100–600 / 160–1,400 mm | 5 mm to 10 m (FAQ) | $1,249 |
| Revopoint MIRACO | Quad-camera IR structured light | 0.05 mm | 100–1,000 mm | 10 mm to 4 m | $1,424 / $1,899 (Pro) |
| Revopoint MetroY Pro | Blue laser + blue structured light | 0.02 mm | 200–400 mm | 10 mm to 1 m | $1,425 |
| EINSTAR Rockit | Blue laser + IR VCSEL | Not listed | 100–600 / 160–1,400 mm | Min 5 mm (laser) | $1,899 |
| EINSTAR VEGA | Infrared MEMS + IR VCSEL | Not listed | 100–350 / 270–1,500 mm | Not listed | $1,999 |

Prices are sale prices where the store showed one. The Toucan page showed both "Pre-order" and "Sold out" labels, and the Seal Lite price was a Christmas sale the page said ends December 30.

**Rules of thumb:** a ring or miniature suits a short-range scanner (Seal Lite, MINI 2); a shoe or helmet a mid-range one (Moose Lite, POP 4); a bumper or a person a long-range infrared mode (EINSTAR 2, MIRACO, VEGA). Our [best 3D scanners for small parts](/en/best/best-3d-scanners-for-small-parts/) goes deeper on tiny objects.

## Tracking: markers, features and texture

A handheld scanner has to know where it is relative to the object. There are three ways:

- **Feature tracking** uses the object's shape; it fails on flat or symmetric objects.
- **Texture tracking** uses colour patterns on the surface.
- **Marker tracking** uses reflective dots on or around the object: most reliable, most fiddly.

Laser modes usually rely on markers. Revopoint says "In laser line scanning mode, using markers is a must" on the POP 4, and its MetroY FAQ calls markers "crucial for laser scanning mode", with at least five visible in each frame. The EINSTAR 2 lists only global markers or markers for its laser mode. The Rockit is an exception: EINSTAR's FAQ says its laser mode supports marker-free scanning through feature recognition. On the budget side, 3DMakerpro describes the Moose Lite's AI visual tracking as "smooth, marker free scanning."

To avoid sticking dots on a part, put markers on a mat or turntable instead; Revopoint suggests its Magic Mat.

## Dark, shiny and clear objects

Black plastic, chrome and glass are the hardest things to scan.

- **Structured light** brands generally advise scanning spray. Revopoint says to "use scanning spray for transparent, dark, or highly reflective objects" for the MINI 2, POP 3 Plus and MIRACO.
- **Blue laser** modes cope better. Revopoint says the POP 4's multi-line laser can scan "flat, shiny, or dark surfaces without spray", and the MetroY needs no spray on shiny or dark surfaces. EINSTAR's FAQ says the EINSTAR 2 can handle reflective surfaces without spray.
- **Transparent and mirror-like** objects still need spray on every scanner we checked, including the laser models.

![EINSTAR 2 handheld 3D scanner](https://cdn.shopify.com/s/files/1/0677/2323/1387/files/einstar2_1_fc16b46d-900b-448a-af58-0a7ffee3f657.jpg?v=1775012881)

## Software, computer and export to print

- **Revopoint:** Revo Scan is free and runs on Windows, macOS, iOS and Android, according to Revopoint. The MetroY uses Revo Metro. Revo Design is a paid add-on for turning scans into CAD.
- **3DMakerpro:** JMStudio is free with every scanner; Geomagic Wrap is sold separately, and Wrap Lite comes with the Toucan Premium combo.
- **EINSTAR:** EXModel is sold in bundles; the EINSTAR 2 with EXModel Personal was $1,474, **$225 more** than the scanner alone (our math). The VEGA uses StarVision on PC, with an Intel i7 and 32 GB RAM recommended.

**Export formats:** every scanner here exports STL, which any slicer reads. Revopoint and the EINSTAR 2 and Rockit also export 3MF. 3DMakerpro lists OBJ, STL, PLY and ASC. To edit a part, a tool that converts the mesh to CAD matters more than a higher point count.

**Standalone scanners** have their own screen and battery. The MIRACO has a 6-inch 2K AMOLED screen and a 5,000 mAh battery, the VEGA a 6.4-inch OLED and a 5,000 mAh battery, and the Toucan an HD touchscreen and a 6,600 mAh battery, according to each brand. They cost more but let you scan a car or a sculpture without carrying a laptop.

![3DMakerpro Toucan standalone 3D scanner](https://cdn.shopify.com/s/files/1/0563/9290/8869/files/2560x2560-1_76c664f1-246b-44fb-af54-bac8d6257198.png?v=1758604508)

## How to choose a 3D scanner by need: our picks

### Cheapest way in: 3DMakerpro Moose Lite

{{product: 3dmakerpro-moose-lite}}

Near-infrared structured light, 0.05 mm accuracy and marker-free tracking for objects from 15 mm to 1.5 m. Kits were $239 (Standard), $275 (Premium) and $413 (Luxury); check what each kit includes before you order. Compare it with the [full Moose](/en/compare/3dmakerpro-moose-vs-3dmakerpro-moose-lite/).

### Best all-rounder: Revopoint POP 4

{{product: revopoint-pop-4}}

Three light sources in one: a blue laser for shiny parts and detail, and two structured light modes for faster, larger scans, with Wi-Fi 6 and an optional battery grip. The trade-off is markers in laser mode. See [Revopoint POP 4 vs EINSTAR Rockit](/en/compare/revopoint-pop-4-vs-einstar-rockit/).

### Small, detailed parts: Revopoint MINI 2

{{product: revopoint-mini-2}}

Blue structured light with 0.02 mm point distance and a 120–250 mm working distance, built for objects from 10 mm. It comes with 500 markers, but needs spray on dark or shiny parts.

### Dark and shiny parts: EINSTAR 2

{{product: einstar-2}}

Blue laser lines for detail plus an infrared mode for large objects, and EINSTAR says it handles black and reflective surfaces without spray. EINSTAR does not list an accuracy figure. Read [EINSTAR 2 vs Revopoint POP 3 Plus](/en/compare/einstar-2-vs-revopoint-pop-3-plus/).

### Measurement-grade detail: Revopoint MetroY Pro

{{product: revopoint-metroy-pro}}

The lowest listed accuracy here (0.02 mm single frame) and a blue structured light mode alongside its lasers, for objects up to 1 m. It suits engineers more than hobbyists. See [MetroY Pro vs EINSTAR Rockit](/en/compare/revopoint-metroy-pro-vs-einstar-rockit/).

### Scanning away from a desk: Revopoint MIRACO

{{product: revopoint-miraco}}

Scans and processes on the device, with a 100–1,000 mm working distance for objects up to 4 m. The Pro adds 32 GB of RAM. Compare it with the battery-powered [EINSTAR VEGA](/en/compare/einstar-vega-vs-revopoint-miraco/).

On a tighter budget, our [best budget 3D scanners](/en/best/best-budget-3d-scanners/) lists more lower-priced options.

Scanning chrome, black plastic or glass? Read [how to 3D scan shiny, black and transparent objects](/en/blog/how-to-3d-scan-shiny-and-dark-objects/) for spray, lighting and scanner settings that work.

## FAQ

**Is structured light or laser better for 3D scanning?** Neither is better for everything. Structured light is faster and easier on matte, textured objects and people. Blue laser lines give sharper detail and usually handle dark or shiny parts without spray, but most laser modes need tracking markers. Hybrid scanners such as the POP 4 offer both.

**What is the difference between accuracy and resolution?** Accuracy is how close the scan's shape and size are to the real object. Resolution, or point distance, is how densely the surface is sampled. A scan can show fine texture yet still be slightly too large, so check the listed accuracy for parts that must fit.

**Can photogrammetry replace a 3D scanner?** For large objects, statues or outdoor scenes where exact size matters less, yes, and it costs little. For mechanical parts, small objects, shiny surfaces or anything that must fit, a dedicated scanner is far more reliable and faster to process.

**Do I need scanning spray?** For transparent or mirror-like objects, yes, on every scanner we checked. For dark or glossy plastic, a blue laser mode often works without it, while infrared structured light scanners usually need a light coat. Use a spray that evaporates so the part is clean afterwards.

**Which export format should I use for 3D printing?** STL works in every slicer, and 3MF keeps units and colour more reliably. Revopoint and EINSTAR scanners export both; 3DMakerpro's JMStudio exports STL, OBJ, PLY and ASC. Fill holes and make the mesh watertight before slicing.

## Sources

Specs and prices from the official Revopoint (global store), EINSTAR (US store) and 3DMakerpro stores, checked December 23–24, 2026. Volumetric accuracy examples and the EXModel price difference are our own math from those listings.
