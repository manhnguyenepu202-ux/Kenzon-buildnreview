---
title: How to fix 3D print stringing: 8 causes and fixes, in the right order (2026)
strapline: Why your prints have hairs and cobwebs, and the order to fix it in: dry filament, temperature, retraction, travel moves and nozzle care.
description: How to fix 3D print stringing: dry your filament, lower temperature, tune retraction, use combing and wipe moves, with a temperature tower and retraction test method.
date: 2026-12-23
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, bambu-lab-p2s, creality-k2-combo, biqu-panda-breath
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores as listed in our product pages on 23 December 2026.*

**How do you fix stringing on 3D prints?** Work through the causes in this order: **dry your filament** (wet filament is the most common cause, especially PETG and TPU), **lower the nozzle temperature** in 5°C steps with a temperature tower, **tune retraction** distance and speed with a retraction test, then turn on **travel settings** such as combing, wipe and "avoid crossing walls". Most stringing disappears after the first two steps. Small leftover hairs can be removed with a quick pass of a heat gun.

Stringing, also called oozing or cobwebbing, is molten plastic leaking from the nozzle while the print head moves between parts. It looks like thin hairs between towers or across gaps. It rarely ruins a print, but it is the most common reason a good model looks messy.

> **Quick answer**
> 1. Dry the filament.
> 2. Print a temperature tower and lower the temperature.
> 3. Print a retraction test and tune distance and speed.
> 4. Turn on combing, wipe and avoid crossing walls.
> 5. Clean or replace a worn nozzle.

![Snapmaker U1 3D printer](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/SnapmakerU13DPrinter_2.webp?v=1784886329)

## Why stringing happens

When the nozzle stops extruding to travel, pressure in the hot plastic keeps pushing a little out. Retraction pulls the filament back to relieve that pressure. Stringing appears when the plastic is too runny (too hot or full of moisture), retraction is too short or slow, or the head travels over open space for too long.

## The 8 causes and how to fix each

| Cause | Sign | Fix |
|---|---|---|
| Wet filament | Popping, steam, fuzzy surfaces, lots of strings | Dry it; see our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/) |
| Temperature too high | Fine hairs everywhere, droopy overhangs | Lower 5°C at a time with a temperature tower |
| Retraction too short | Thick strings | Increase retraction distance in small steps |
| Retraction too slow | Strings and blobs at travel start | Raise retraction speed |
| Long travel over open air | Strings across gaps | Turn on combing and avoid crossing walls |
| No wipe | Small blobs and hairs at seams | Turn on wipe or coasting |
| Worn or dirty nozzle | Drips and inconsistent strings | Clean or replace the nozzle |
| Material choice | PETG and TPU string more than PLA | Expect some; tune harder and dry well |

## Step 1: dry your filament

Nylon, PETG, TPU and even PLA absorb moisture from the air. Wet filament boils in the nozzle, makes steam and oozes. Dry it in a filament dryer or a low-temperature oven following the filament maker's temperature, then store it in a sealed box with desiccant. If stringing suddenly appears on a spool that used to print cleanly, moisture is the first suspect.

## Step 2: print a temperature tower

A temperature tower prints the same small section at several temperatures, usually 5°C apart. Most slicers include one under calibration. Choose the coolest section that still has good layer bonding and clean overhangs, then use that temperature as your default for that spool.

## Step 3: tune retraction

Print a retraction test: two or more thin towers with a gap between them. Change one setting at a time.

- **Direct-drive extruders** (most modern printers, including the Snapmaker U1, Bambu P2S and Creality K2) usually need short retraction, often well under 2 mm. Check your printer's default profile first.
- **Bowden extruders** need longer retraction because the tube compresses.
- Increase distance in small steps until strings stop. Too much retraction can cause clogs and gaps at the start of lines.
- Raise retraction speed if strings start right where the nozzle begins to travel.

## Step 4: travel settings

- **Combing** keeps travel inside the part where it can.
- **Avoid crossing walls** or perimeters routes travel around holes rather than over them.
- **Wipe** moves the nozzle along the last line before travel so any ooze is left on the part.
- **Travel speed:** a faster travel gives plastic less time to leak.

## Step 5: check the hardware

A worn brass nozzle or one coated with burnt plastic can drip and string. Clean the outside with a brass brush while hot, and replace nozzles that have printed many kilograms or any abrasive filament. Many current printers have quick-swap nozzles, which makes this a one-minute job.

## Stringing on multicolour printers

Multicolour prints often have many small separate islands, which means more travel and more chances for strings. A toolchanger has an extra source: an idle nozzle can ooze while it waits. Printers like the [Snapmaker U1](/en/review/snapmaker-u1/) manage this with priming and nozzle wiping, but drying filament and correct temperature still matter for every toolhead. Our [toolchanger vs AMS guide](/en/blog/toolchanger-vs-ams-multicolor-3d-printing/) explains the difference.

## Printers and accessories in this guide

{{product: snapmaker-u1}}

A four-toolhead printer for multicolour work. Calibrate temperature and retraction for each filament you load in each toolhead.

{{product: bambu-lab-p2s}}

An enclosed CoreXY all-rounder with a quick-swap nozzle, which makes nozzle replacement easy when stringing comes from wear.

{{product: creality-k2-combo}}

An enclosed multicolour printer with Creality's CFS. Keep filament in the CFS dry, especially in humid rooms.

{{product: biqu-panda-breath}}

A chamber heater with HEPA and carbon filtration for enclosed printers. It is mainly for warping-prone materials like ABS and ASA, not a substitute for a filament dryer.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

**What is the most common cause of stringing?** Wet filament, followed by printing too hot. Dry the filament and lower the temperature before changing retraction.

**Does PETG string more than PLA?** Yes. PETG is stickier and oozes more, so it usually needs drier filament, a slightly lower temperature and well-tuned retraction.

**How do I remove strings after printing?** Pass a heat gun or hair dryer on high quickly over the strings; they shrink and fall off. Larger ones can be trimmed with flush cutters.

**Can too much retraction cause problems?** Yes. Very long retraction can pull molten plastic into the cool zone and cause clogs, or leave gaps at the start of lines.

## Sources

Printer and accessory specs and prices from Snapmaker, Bambu Lab, Creality and BIQU's official US stores as recorded in our product pages on 23 December 2026, and general FDM calibration practice. We have not run these printers ourselves.
