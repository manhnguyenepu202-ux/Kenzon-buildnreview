---
title: How to fix 3D print warping: bed, temperature, enclosure and design fixes (2026)
strapline: Why corners lift off the bed, and the fixes that actually work for PLA, PETG, ABS and ASA, from first layer to enclosure.
description: Fix 3D print warping: level and clean the bed, tune temperatures, control drafts, add brims, change the design and know when you need an enclosure.
date: 2026-12-23
topic: How-to
cover: elegoo-centauri-carbon-2-combo
related: elegoo-centauri-carbon-2-combo, snapmaker-u1, creality-k2-combo, bambu-lab-p1s
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Specs and prices come from the brands' official US stores and our product data, checked on 23 December 2026.*

**How do you fix 3D print warping?** Warping happens when the plastic shrinks as it cools and pulls the corners of the print up off the bed. Fix it in this order: **clean the bed** with soap and water or isopropyl alcohol, **re-level and tune the first layer** so it is slightly squished, **raise the bed temperature** to the filament maker's range, **turn the part cooling fan down** for the first layers, **add a brim**, and **block drafts**. For ABS, ASA and nylon, an **enclosed printer** that keeps the air warm is usually the real fix.

> **Quick answer**
> - **PLA:** clean bed, 55–65 °C bed, fan off for the first 2–3 layers, brim on large flat parts
> - **PETG:** 70–85 °C bed, slower first layer, glue stick or textured PEI for release
> - **ABS and ASA:** 90–110 °C bed, fan low, brim, **enclosure needed**
> - **Design:** round sharp corners, add mouse ears, split very large flat parts
> - **Enclosed printers:** [ELEGOO Centauri Carbon 2 Combo](/en/review/elegoo-centauri-carbon-2-combo/), [Snapmaker U1](/en/review/snapmaker-u1/), [Creality K2 Combo](/en/review/creality-k2-combo/), [Bambu Lab P1S](/en/review/bambu-lab-p1s/)

Warping is one of the most common reasons a print fails. It often starts small, one corner lifting a millimetre, then grows until the part breaks free or the nozzle catches it. Because the cause is physical (plastic shrinks as it cools), the fixes are about reducing that shrinkage, holding the first layer down harder and keeping the temperature even across the part.

## Why prints warp

Every thermoplastic shrinks as it cools. The first layers sit on a warm bed, while the upper layers cool in the room air. As each new layer cools and shrinks, it pulls on the layers below. The pull is strongest at sharp corners and along long, straight edges. If the pull is stronger than the grip between the first layer and the bed, the corner lifts.

Three things decide whether a print warps:

- **The material:** ABS, ASA, nylon and polycarbonate shrink much more than PLA or PETG.
- **The temperature difference:** the bigger the gap between the hot plastic, the bed and the room, the more stress builds up.
- **The grip:** a clean, well-squished first layer on the right surface resists the pull.

## Step 1: clean the bed

Oils from your fingers are the most common cause of poor adhesion. Wash a removable PEI plate with warm water and dish soap, rinse and dry it without touching the print area. Between prints, a wipe with isopropyl alcohol is enough. Do this before trying anything else; it fixes a surprising number of warping problems on its own.

## Step 2: level the bed and tune the first layer

A first layer that is too high just lies on the bed instead of being pressed into it. Run the printer's auto-levelling, then check the first layer: lines should be slightly flattened and touching each other, with no gaps. If lines are round and separate, lower the Z offset in small steps. If the nozzle scrapes or the surface looks rough and transparent, raise it.

Slow the first layer to about 20 to 30 mm/s in the slicer. Fast printers still benefit from a slow first layer, because the plastic has more time to bond.

## Step 3: set bed and nozzle temperatures

| Material | Bed temperature (typical) | Part cooling fan | Enclosure |
| --- | --- | --- | --- |
| PLA | 55–65 °C | Off first 2–3 layers, then high | Not needed, keep away from drafts |
| PETG | 70–85 °C | Low to medium | Helpful for large parts |
| ABS | 95–110 °C | Off or very low | Needed |
| ASA | 90–110 °C | Low | Needed |
| Nylon | 70–90 °C | Off | Needed, plus dry filament |

Always start from the filament maker's printed range. A bed that is too hot can make PLA sag at the bottom (elephant's foot) instead of fixing warping, so raise it in 5 °C steps.

<p><strong>Need filament for your next print?</strong> Get 15% off your first Polymaker order with code <strong>MANHNGUYEN</strong>.</p>

<p><a class="btn btn-dark btn-sm" style="color:#fff;text-decoration:none" href="https://shop.polymaker.com/MANHNGUYEN" rel="sponsored nofollow noopener" target="_blank">Shop Polymaker</a></p>

*Affiliate link: BuildNReview may earn a commission, at no extra cost to you.*

## Step 4: control the cooling

The part cooling fan is great for overhangs and detail, but on the first layers it cools the plastic too fast and increases shrinkage. Most slicers let you keep the fan off for the first few layers. For ABS and ASA, keep the fan low for the whole print, and use it only for bridges and overhangs.

## Step 5: add a brim or mouse ears

A **brim** adds extra lines around the base of the print, increasing the area that grips the bed. A 5 to 8 mm brim is usually enough. **Mouse ears** are small discs at the corners only, which are quicker to remove. Rafts also stop warping but leave a rough bottom surface, so use them only when nothing else works.

## Step 6: improve the bed surface

- **Textured PEI** grips PLA and PETG well and releases parts when cool.
- **Smooth PEI** gives a glossy bottom; it may need glue stick for PETG to stop it sticking too hard.
- **Glue stick** adds grip on any surface and acts as a release layer for PETG.
- **Specialist adhesives** for ABS and nylon help on large parts.

## Step 7: block drafts and stabilise the room

An open window, an air conditioner or a fan blowing across the printer cools one side of the print faster than the other, which is enough to warp PLA. Move the printer, close the door, or build a simple enclosure. For ABS and ASA, a proper enclosure keeps the air around the print warm, which reduces the temperature difference between layers. That is why enclosed printers handle these materials far better.

## Step 8: change the design

If a part still warps, the shape may be the problem:

- **Round sharp corners** in the CAD model; a 3 to 5 mm fillet reduces corner stress.
- **Split long, flat parts** into pieces and join them after printing.
- **Reduce infill** on large parts; dense infill shrinks more.
- **Orient the part** so its largest flat face is not the first layer when possible.
- **Add thin "anti-warp" tabs** in the model at corners.

## Common warping problems and fixes

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Corners lift after a few layers | Shrinkage, weak first layer | Clean bed, lower Z offset, brim |
| Whole part pops off mid-print | Poor adhesion | Clean bed, glue stick, slower first layer |
| Layers split on tall ABS parts | Cool air around print | Enclosure, lower fan |
| Only one side warps | Draft on that side | Block drafts, move printer |
| PETG tears the bed surface | Too much adhesion | Glue stick as release layer |

## When an enclosed printer is the real fix

If you print ABS, ASA or nylon, or you print large flat PETG parts, an enclosed printer often solves warping that no slicer setting will. The enclosure holds warm air around the print, so the upper layers cool more slowly and pull less on the base.

![ELEGOO Centauri Carbon 2 Combo enclosed printer](https://cdn.shopify.com/s/files/1/0296/9026/5648/files/2.CC2C_14343a32-ac78-462b-b591-86ef465122ed.jpg?v=1772439271)

### ELEGOO Centauri Carbon 2 Combo

An enclosed CoreXY printer with a 350 °C hotend and a four-colour system. ELEGOO's US store listed the combo at **$399** when we checked. The enclosure and high-temperature hotend suit ABS and ASA.

{{product: elegoo-centauri-carbon-2-combo}}

### Snapmaker U1

Snapmaker's four-toolhead printer, **$749** on its US store when we checked. Snapmaker notes that engineering filaments need the optional top cover, so add it if you plan to print ABS or ASA.

{{product: snapmaker-u1}}

### Creality K2 Combo

An enclosed 260 mm cube CoreXY with a four-colour CFS. Good for larger ABS and ASA parts thanks to the closed chamber.

{{product: creality-k2-combo}}

### Bambu Lab P1S

A popular enclosed CoreXY for ABS and ASA on a budget. Our [best Bambu Lab P1S accessories](/en/blog/best-bambu-lab-p1s-accessories/) guide covers useful add-ons.

{{product: bambu-lab-p1s}}

## Our verdict

Most PLA and PETG warping comes down to a dirty bed, a first layer that is too high, too much fan early on and drafts. Fix those first. For ABS, ASA and nylon, an enclosure is the most reliable fix; the **ELEGOO Centauri Carbon 2 Combo** at $399 is a low-cost enclosed option, and the **Snapmaker U1** adds four-toolhead colour if you print colour as well as engineering parts.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).


**Printing in a garage or cold spare room?** See [how to 3D print in a cold room](/en/blog/how-to-3d-print-in-a-cold-room/) for winter fixes.

## FAQ

**Why do my PLA prints warp?** Usually a dirty bed, a first layer that is too high, the fan cooling the first layers too fast or a draft across the printer.

**Does a brim stop warping?** It helps a lot by increasing grip at the base. A 5 to 8 mm brim works for most parts.

**What bed temperature stops warping?** Use the filament maker's range: about 55–65 °C for PLA, 70–85 °C for PETG and 90–110 °C for ABS and ASA.

**Do I need an enclosure for ABS?** Yes, for anything but small parts. An enclosure keeps the air warm and reduces the shrinkage that causes warping and layer splits.

**Can glue stick stop warping?** It improves adhesion on most surfaces and acts as a release layer for PETG.

**Should I use a raft?** Only when a brim and other fixes are not enough, because a raft leaves a rough bottom surface.

## Sources

Printer specs and the Centauri Carbon 2 Combo and U1 prices from the brands' official US stores and our product data, checked on 23 December 2026. Temperature ranges and fixes are general 3D printing practice; always follow your filament maker's settings.
