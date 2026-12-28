---
title: How to 3D print PETG: temperatures, bed surface, stringing fixes and settings (2026)
strapline: PETG is tougher and more heat resistant than PLA, but it strings, sticks too hard to some plates and hates wet spools. Here are the settings that work.
description: How to 3D print PETG step by step: dry the filament, nozzle 230–250 °C and bed 70–85 °C, the right plate and release layer, Z offset, fan and speed, retraction to stop stringing, supports, and which printers handle PETG well.
date: 2026-12-25
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, elegoo-centauri-carbon-2-combo, bambu-lab-a1, creality-k2-combo
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. Bambu Lab links are plain links and earn us nothing. We haven't tested these printers hands-on. Specs and prices come from the brands' official US stores and our product data, checked on 25 December 2026.*

**How do you 3D print PETG?** Start with **dry filament**, then print at a **nozzle temperature of about 230 to 250 °C** and a **bed of 70 to 85 °C**, on **textured PEI** or on smooth PEI with a thin layer of **glue stick** as a release layer. Set the **Z offset slightly higher** than for PLA so the first layer is not squashed, run the **part fan at 30 to 50 percent**, and print a little **slower than PLA**. Most PETG problems, especially stringing and blobs, come from wet filament or a nozzle that is too hot.

> **Quick answer**
> - **Nozzle:** 230–250 °C (start at 240 °C, follow the spool label)
> - **Bed:** 70–85 °C
> - **Plate:** textured PEI, or smooth PEI with glue stick as a release layer
> - **Fan:** 30–50 percent; off for the first layers
> - **Speed:** 10–20 percent slower than your PLA profile to start
> - **Dry it:** about 65 °C for 4–6 hours if it pops or strings

## Why print in PETG?

PETG sits between PLA and ABS. It is tougher and less brittle than PLA, handles more heat (PLA softens around 55 to 60 °C, PETG closer to 70 to 80 °C), resists water and many household chemicals, and it is food-contact friendly in its raw form, though a printed part with layer lines is hard to clean properly. Unlike ABS and ASA, it barely smells and rarely warps, so it prints well on an open-frame printer.

That makes PETG the usual choice for functional parts: brackets, clips, plant pots, car interior parts that see sun, outdoor fixtures, enclosures for electronics and anything that would crack in PLA. If you are still choosing between materials, our [beginner's guide to PLA, PETG, ABS, ASA and TPU](/en/blog/pla-petg-abs-asa-tpu-beginner-guide/) compares them side by side.

| Property | PLA | PETG | ABS / ASA |
|---|---|---|---|
| Ease of printing | Easiest | Easy, a little stringy | Harder, needs enclosure |
| Heat resistance | ~55–60 °C | ~70–80 °C | ~90–100 °C |
| Toughness | Stiff, brittle | Tough, slightly flexible | Tough |
| Warping | Low | Low | High |
| Smell | Low | Low | Noticeable |
| Enclosure needed | No | No | Yes |

## Step 1: dry the filament

PETG absorbs moisture from the air more readily than PLA, and wet PETG is the most common reason for bad prints. Signs of a wet spool are popping or crackling sounds at the nozzle, steam, fine hairs and strings between parts, rough or bubbly surfaces and weak layers.

Dry PETG at about **65 °C for 4 to 6 hours** in a filament dryer, then keep it in a sealed box or bag with desiccant. If you print PETG often, feed it straight from a dry box. Our guide on [how to dry 3D printer filament](/en/blog/how-to-dry-3d-printer-filament/) covers dryers, ovens and storage.

<p><strong>Stocking up on PETG?</strong> Get 15% off your first Polymaker order with code <strong>MANHNGUYEN</strong>.</p>

<p><a class="btn btn-dark btn-sm" style="color:#fff;text-decoration:none" href="https://shop.polymaker.com/MANHNGUYEN" rel="sponsored nofollow noopener" target="_blank">Shop Polymaker</a></p>

*Affiliate link: BuildNReview may earn a commission, at no extra cost to you.*

## Step 2: set the temperatures

Always start from the range printed on your spool, because brands differ. A good starting point:

- **Nozzle:** 240 °C. Go down 5 °C at a time if you see stringing or blobs, up 5 °C if layers look weak or the surface is dull.
- **Bed:** 75 °C for most textured PEI plates; 80 to 85 °C for large flat parts.

Print a temperature tower if your slicer has one. It shows the best temperature for that exact spool in about 30 minutes and saves hours of trial and error.

## Step 3: pick the right plate and use a release layer

PETG sticks very well, sometimes too well. On a smooth PEI sheet or glass, it can bond so hard that it tears chunks out of the surface when you remove the print. Two safe options:

1. **Textured PEI:** PETG grips while the bed is hot and lets go once it cools. This is the easiest choice.
2. **Smooth PEI or glass with glue stick:** a thin, even layer of glue stick acts as a release agent so the print comes off cleanly.

Let the plate cool before removing the print. Flex a spring-steel sheet gently rather than prying with a scraper.

## Step 4: set the Z offset a little higher than PLA

With PLA you want a first layer that is squished into the plate. With PETG, too much squish makes the nozzle drag through the plastic, building up a blob on the nozzle that drops onto the print later. Raise the Z offset by about **0.02 to 0.05 mm** from your PLA setting so the first lines are round on top and just touching. If you are fighting first-layer problems, see [how to fix a first layer not sticking](/en/blog/how-to-fix-first-layer-not-sticking/).

## Step 5: cooling and speed

PETG likes less cooling than PLA. Too much fan weakens layer bonding; too little causes drooping on overhangs and bridges.

- **First 2 to 3 layers:** fan off.
- **Normal layers:** 30 to 50 percent.
- **Bridges and overhangs:** up to 70 to 100 percent if needed.

Start about 10 to 20 percent slower than your PLA profile. Modern fast printers can push PETG quickly, but volumetric flow is the limit: PETG flows less easily than PLA, so very high speeds lead to under-extrusion. Most slicers have a PETG profile for your printer that already sets a sensible maximum flow.

## Step 6: stop stringing

PETG strings more than PLA. Fix it in this order:

1. **Dry the spool.** Wet filament strings no matter what else you change.
2. **Lower the nozzle temperature** by 5 °C steps.
3. **Tune retraction.** On a direct-drive extruder, start around 0.8 to 1.5 mm; on a Bowden setup, 4 to 6 mm. Run a retraction test.
4. **Increase travel speed** so the nozzle spends less time oozing over gaps.
5. **Turn on "avoid crossing perimeters"** or combing in your slicer.
6. **Wipe the nozzle.** PETG sticks to the nozzle and drops blobs; a silicone sock on the hotend helps.

Light wisps can be removed with a quick pass of a heat gun or a hair dryer on high. Our full [stringing guide](/en/blog/how-to-fix-3d-print-stringing/) has more detail.

## Step 7: supports for PETG

PETG supports bond strongly and can be hard to remove. Increase the **support Z distance** to about 0.2 to 0.25 mm, use fewer interface layers, and try tree supports. On a multi-material printer, a common trick is to print the support interface in **PLA**, which does not bond well to PETG and peels away cleanly.

## Which printers handle PETG well?

Almost any modern FDM printer with a heated bed that reaches 80 °C and a hotend that reaches 250 °C can print PETG. An enclosure is not required, but it keeps drafts off larger prints. These four printers are listed for PETG and cover different budgets.

### Snapmaker U1

{{product: snapmaker-u1}}

The U1 is an enclosed CoreXY toolchanger with four toolheads and a 270 × 270 × 270 mm build volume. For PETG, the useful part is that each toolhead holds its own material, so you can load PETG for the part and PLA in another toolhead for easy-release support interfaces without purging one nozzle between them. Snapmaker lists the U1 at $699 on its US store.

### ELEGOO Centauri Carbon 2 Combo

{{product: elegoo-centauri-carbon-2-combo}}

An enclosed CoreXY printer with a 256 mm cube build volume, a hotend rated to 350 °C and a bed to 110 °C, so PETG is well within its range and it can move on to ABS and ASA later. The Combo with the four-filament CANVAS system is $449, or $399 without it.

### Bambu Lab A1

{{product: bambu-lab-a1}}

An open-frame bed-slinger with a textured PEI spring-steel plate, a hotend up to 300 °C and automatic calibration. It is a simple, affordable way into PETG for functional parts. Bambu Lab lists it at $259.

### Creality K2 Combo

{{product: creality-k2-combo}}

An enclosed CoreXY printer with a 260 mm cube build volume and the four-spool CFS system, at $521 for the Combo or $419 without CFS in our product data. Its enclosure helps with large PETG parts in a cold room.

## Common PETG problems and fixes

| Problem | Likely cause | Fix |
|---|---|---|
| Strings and hairs | Wet filament, nozzle too hot | Dry the spool, lower temperature 5 °C, tune retraction |
| Blobs and zits | Nozzle dragging, ooze | Raise Z offset slightly, wipe the nozzle, use a silicone sock |
| Print won't come off | PETG bonded to smooth plate | Use textured PEI or glue stick; let the bed cool |
| Weak, splitting layers | Too much fan or too cold | Lower fan, raise temperature 5 °C |
| Droopy overhangs | Too little cooling | More fan on overhangs, add supports |
| Rough, bubbly surface | Wet filament | Dry at about 65 °C for 4–6 hours |
| Corners lifting | Dirty bed, draft | Clean the plate, add a brim; see our [warping guide](/en/blog/how-to-fix-3d-print-warping/) |

## Our verdict

PETG is the most useful step up from PLA for functional parts. Dry the spool, use textured PEI or a glue-stick release layer, keep the first layer a touch higher and the fan lower than PLA, and most problems go away. An open-frame printer like the [Bambu Lab A1](/en/review/bambu-lab-a1/) handles it fine; an enclosed printer such as the [Snapmaker U1](/en/review/snapmaker-u1/) or [ELEGOO Centauri Carbon 2 Combo](/en/review/elegoo-centauri-carbon-2-combo/) adds draft protection and room to move on to ABS and ASA. If you are deciding between the two styles, read [open-frame vs enclosed 3D printers](/en/blog/open-frame-vs-enclosed-3d-printer/).

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

**What temperature should I print PETG at?** Most PETG prints well at 230 to 250 °C on the nozzle and 70 to 85 °C on the bed. Start at 240 °C and 75 °C, and follow the range on your spool.

**Do I need an enclosure for PETG?** No. PETG rarely warps and prints well on an open-frame printer. An enclosure helps keep drafts off large parts in a cold room.

**Why is my PETG stringing so much?** Usually the filament is wet or the nozzle is too hot. Dry the spool, lower the temperature 5 °C at a time and tune retraction.

**Can PETG damage a PEI plate?** It can bond too strongly to smooth PEI or glass. Use textured PEI or apply glue stick as a release layer, and let the plate cool before removing the print.

**Is PETG stronger than PLA?** PETG is tougher and less brittle, and it handles more heat. PLA is stiffer but snaps more easily.

**Should the cooling fan be on for PETG?** Off for the first layers, then about 30 to 50 percent. Use more fan only for bridges and overhangs.

## Sources

Printer specs and prices from the brands' official US stores and our product data, checked on 25 December 2026. Temperature ranges and fixes are general 3D printing practice; always follow your filament maker's settings.
