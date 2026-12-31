---
title: Snapmaker U1 multicolor printing: 4-colour setup, slicing and fixes (2026)
strapline: Load four filaments, assign colours in the slicer, cut waste and fix the usual first-print problems on Snapmaker's four-toolhead printer.
description: How to print multicolor on the Snapmaker U1 step by step: loading four toolheads, preparing a multicolor model, assigning extruders in the slicer, prime towers and waste, calibration, two-material prints and common fixes.
date: 2026-12-23
updated: 2026-12-31
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, bambu-lab-h2d, creality-k2-combo, elegoo-centauri-carbon-2-combo
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested the Snapmaker U1 hands-on. Specs and prices come from Snapmaker's official US store and our product data, checked on 31 December 2026.*

**How do you print in multiple colours on the Snapmaker U1?** Load up to four filaments, one per toolhead, and let the printer run its calibration. In the slicer, import a multicolor model (a 3MF with colours, or several STL parts), assign each colour or part to toolhead 1 to 4, keep a small prime tower, then slice and print. Because the U1 swaps whole toolheads instead of flushing one nozzle, colour changes take about five seconds and waste far less filament than single-nozzle colour changers.

> **Quick answer**
> - **Colours per print:** up to 4, one per toolhead
> - **Model types:** a painted 3MF, or separate STL parts for each colour
> - **Waste:** much lower than single-nozzle changers, but keep a small prime tower for clean colour starts
> - **Calibrate:** run toolhead offset calibration after setup and after changing a nozzle
> - **Printer:** [Snapmaker U1](/en/review/snapmaker-u1/), $699 on Snapmaker's US store on 31 December 2026 (was $999). [Check the current price at Snapmaker](/go/snapmaker-u1)

The U1 is built around multicolor printing. Its SnapSwap system holds four independent toolheads and docks them while the active one prints, a design known as a toolchanger. That changes how you should set up a multicolor print compared with an AMS or CFS-style printer, where one nozzle is purged every time the colour changes. This guide walks through the whole process, from loading filament to fixing common first-print problems. If your printer is new, start with our [Snapmaker U1 first-week setup guide](/en/blog/snapmaker-u1-first-week-setup-guide/).

![Snapmaker U1 four-toolhead multi-material printing](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/TrueMulti-MaterialPrinting_1.webp?v=1787545391)

## How the U1 prints in colour

Each of the four toolheads has its own hotend and nozzle. When the slicer asks for a different colour, the printer parks the current toolhead, picks up the next one and carries on printing. Snapmaker says a swap takes about five seconds. Because the new toolhead was not used to print another colour, it does not need to flush the old colour out of the nozzle. That is why a toolchanger wastes much less filament than a single-nozzle changer; Snapmaker claims up to five times less purge waste. Our [toolchanger vs AMS comparison](/en/blog/toolchanger-vs-ams-multicolor-3d-printing/) explains the difference in detail, and [multicolor 3D printing purge waste](/en/blog/multicolor-3d-printing-purge-waste/) shows why it matters.

![Snapmaker U1 more speed and less waste](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/MoreSpeed.LessWaste.webp?v=1787367600)

## What you need

- Snapmaker U1 with all four toolheads installed
- Up to four spools of filament; start with PLA in four contrasting colours
- The slicer Snapmaker recommends for the U1, or another slicer that has a U1 profile
- A multicolor model: a 3MF painted in colour, or a set of separate STL parts

## Step 1: load the four filaments

1. Dry any filament that has been open for a while; damp filament strings and pops, and with four colours, strings show up as coloured hairs on other parts of the print. Our [filament dryer guide](/en/blog/how-to-dry-3d-printer-filament/) covers drying times.
2. Load one filament per toolhead. The U1 supports automatic filament loading, so feed the filament until the printer takes it.
3. Name or note which colour is in which toolhead. The slicer uses toolhead numbers, not colour names.
4. For long prints, Snapmaker's backup mode can switch to another toolhead loaded with the same filament when one spool runs out. That uses a toolhead, so plan colours accordingly.

## Step 2: calibrate the toolheads

With four nozzles, the printer must know exactly where each one sits relative to the others. If the offsets are wrong, colours do not line up and you see steps or gaps at colour boundaries. Run the U1's calibration after first setup, after replacing a nozzle or hotend, and whenever colour boundaries look misaligned. Snapmaker lists smart calibration as one of the printer's features.

![Snapmaker U1 smart calibration](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/SmartCalibration.webp?v=1787367543)

## Step 3: prepare a multicolor model

There are two common ways to make a model multicolor:

- **Separate parts:** many models on sites like Printables and MakerWorld come as separate STL files, one per colour. Import them together as one object with several parts, so they stay aligned.
- **Painting:** import a single model and use the slicer's colour painting tool to brush areas in each colour. This works well for logos, text and simple details.

A model already saved as a 3MF with colours keeps its colour areas when you open it in a compatible slicer.

## Step 4: assign toolheads in the slicer

1. Select the U1 printer profile and set each of the four filament slots to the filament you loaded, in the same order as the toolheads.
2. Assign each part or painted colour to toolhead 1, 2, 3 or 4.
3. Check the preview with the colour view on, and scroll through the layers to see where colour changes happen.
4. Note the estimated time and filament use for each toolhead.

## Step 5: set the prime tower and waste options

A toolchanger still benefits from a small **prime tower**. When a toolhead has been parked, a little filament may ooze or the nozzle may need a moment to reach full flow. Printing a few lines on the prime tower before printing on the model gives clean colour starts. Keep it as small as the slicer allows for your print. Because there is no colour to flush out, the tower can be much smaller than on a single-nozzle printer.

Tips to cut waste further:

- Print several multicolor parts together so each colour change serves more than one part.
- Keep colour changes to the layers that need them, by placing colour details at the top of a model, such as a raised logo.
- Use the same colour for large inner areas that will not be seen.

## Step 6: print and watch the first layers

Watch the first few layers and the first few colour changes. Check that each toolhead starts printing cleanly, that colours land where the preview shows them and that nothing drags across the print. If a toolhead leaves strings, dry that filament and check its temperature.

## Printing with two materials

The U1 can also combine materials, such as a rigid PLA body with flexible TPU feet, or PLA with a dissolvable or break-away support material. Assign the support material to its own toolhead and set the slicer to use it for support interfaces. Snapmaker notes that engineering filaments need the optional top cover for a stable enclosure temperature. See our [beginner guide to PLA, PETG, ABS, ASA and TPU](/en/blog/pla-petg-abs-asa-tpu-beginner-guide/) for material basics.

![Snapmaker U1 CoreXY system](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/CoreXYSystemwith500mm.webp?v=1787367610)

## Common problems and fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Colours misaligned at edges | Toolhead offsets out of calibration | Run toolhead calibration |
| Coloured strings on the print | Damp filament or ooze from a parked toolhead | Dry filament, keep a prime tower, lower temperature slightly |
| Blobs where a colour starts | Nozzle not primed | Enable the prime tower |
| Colour in the wrong place | Wrong toolhead assignment | Match slicer slots to loaded toolheads |
| Weak bond between materials | Incompatible materials | Pair compatible materials or use mechanical interlocks |

## U1 compared with other multicolor printers

The U1 competes with single-nozzle printers that add a filament changer, such as the Creality K2 Combo, and with dual-nozzle machines such as the Bambu Lab H2D. Single-nozzle changers can hold more than four colours, but they purge filament at every change. Dual-nozzle printers cut waste only between their two nozzles. The U1 sits in the middle: four colours, very little waste. Our [Snapmaker U1 vs Bambu Lab H2D](/en/blog/snapmaker-u1-vs-bambu-lab-h2d/) comparison goes deeper.

{{product: snapmaker-u1}}

{{product: creality-k2-combo}}

{{product: bambu-lab-h2d}}

## Our verdict

Printing in colour on the U1 is mostly about preparation: dry filament, calibrated toolheads and a slicer setup where every colour is on the right toolhead. Get those right and the toolchanger does the rest with far less waste than single-nozzle colour changers. At $699 on Snapmaker's US store on 31 December 2026, the **Snapmaker U1** is one of the most affordable ways into four-colour printing without the purge pile.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

**Related reading:** [Does the Snapmaker U1 have an AMS?](/en/blog/does-the-snapmaker-u1-have-an-ams/) and [SnapDryer bundle review](/en/blog/snapdryer-bundle-review/).

## FAQ

**How many colours can the Snapmaker U1 print?** Up to four in one print, one per toolhead.

**Does the Snapmaker U1 need a prime tower?** It helps. A small prime tower gives each toolhead a clean start after it has been parked, and it is much smaller than on single-nozzle printers.

**Which slicer should I use for the U1?** Snapmaker's recommended slicer with the U1 profile. Other slicers work if they have a U1 profile and support multiple extruders.

**How much filament does the U1 waste?** Far less than single-nozzle colour changers, because it swaps toolheads instead of flushing. Snapmaker claims up to five times less purge waste.

**Can the U1 print with support material?** Yes. Assign the support material to one toolhead and use it for support interfaces.

**Why are my colours misaligned?** The toolhead offsets need calibrating. Run calibration after setup and after changing a nozzle.

[See the Snapmaker U1 on Snapmaker's US store](/go/snapmaker-u1)

## Sources

U1 features, swap time and waste claims from Snapmaker's official US store and our product data; price from Snapmaker's US store on 31 December 2026. Slicing steps are general multicolor printing practice; follow Snapmaker's own guide for your firmware version.
