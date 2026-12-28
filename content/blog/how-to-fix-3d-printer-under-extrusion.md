---
title: How to fix 3D printer under-extrusion: 9 causes and fixes, in the right order (2026)
strapline: Gaps between lines, thin walls and weak, spongy prints all mean too little plastic is coming out. Here is the order to check it in, from filament to firmware.
description: How to fix 3D printer under-extrusion: check filament and diameter, clear partial clogs, raise temperature, fix extruder grip, calibrate flow rate and slow down, with tests for each.
date: 2026-12-26
topic: How-to
cover: flashforge-ad5x
related: flashforge-ad5x, creality-k2-combo, snapmaker-u1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores on 26 December 2026.*

**How do you fix under-extrusion on a 3D printer?** Work from the simplest cause to the hardest: **check the filament** (tangles, wet spools, wrong diameter in the slicer), **clear a partial clog** with a cold pull, **raise the nozzle temperature** 5 to 10°C, **fix the extruder's grip** on the filament, then **calibrate the flow rate** and **lower the print speed** if the hotend can't melt plastic fast enough. Most under-extrusion is a filament, clog or speed problem, not a broken part.

Under-extrusion means the printer pushes out less plastic than the slicer asked for. You see it as gaps between lines on the top surface, thin or missing walls, small holes in the infill, layers that don't stick to each other, and prints that feel light and crack easily. It can affect the whole print or appear only partway through, and that difference is your first clue.

> **Quick answer**
> 1. Check the spool turns freely and the filament is dry.
> 2. Confirm filament diameter (1.75 mm) in the slicer.
> 3. Do a cold pull to clear a partial clog.
> 4. Raise nozzle temperature 5 to 10°C.
> 5. Check the extruder gears grip the filament.
> 6. Calibrate flow rate (extrusion multiplier).
> 7. Lower print speed or use a high-flow nozzle.

![Flashforge AD5X four-color 3D printer](https://cdn.shopify.com/s/files/1/0591/8641/3646/files/20260509-093938.png?v=1778291961)

## Is it the whole print, or only part of it?

- **Under-extrusion from the first layer:** usually a slicer setting (diameter, flow), the nozzle too close to the bed, or a clog that was there before you started.
- **Starts partway through:** a tangled spool, filament grinding, heat creep in the cold end, or a clog building up during the print.
- **Only on fast sections or big infill areas:** the hotend can't melt filament fast enough at that speed (a volumetric flow limit).
- **Only on one color in a multi-color print:** a problem in that filament path, such as a worn feeder, a kinked tube or a damp spool.

## The 9 causes and how to fix each

| Cause | Sign | Fix |
|---|---|---|
| Spool snag or tangle | Under-extrusion starts suddenly mid-print | Untangle; check the spool holder turns freely |
| Wet filament | Popping, steam, rough and weak walls | Dry it; see our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/) |
| Wrong filament diameter in slicer | Thin lines from the start | Set 1.75 mm (or 2.85 mm if that is your filament) |
| Partial clog | Thin, wavy lines; clicking extruder | Cold pull; see our [clogged nozzle guide](/en/blog/how-to-fix-a-clogged-3d-printer-nozzle/) |
| Temperature too low | Weak layers, extruder clicking on fast moves | Raise 5 to 10°C, within the filament's range |
| Extruder grip | Ground-down filament, dust at the gears | Clean gears; adjust tension |
| Flow rate too low | Small gaps on top surfaces | Calibrate flow (extrusion multiplier) |
| Speed above the hotend's limit | Gaps only at high speed | Lower speed or volumetric flow limit |
| Heat creep | Starts after 20 to 60 minutes, often in PLA | Check the hotend fan; cool the enclosure |

## Step 1: check the filament path

Unroll a meter of filament and feel for kinks or flat spots. Make sure the spool turns with almost no force and that the filament doesn't cross over itself on the reel. A spool that snags pulls the filament back and starves the extruder, and the print suddenly turns thin and stringy. On printers with a multi-color unit, also check each feed tube for sharp bends.

Wet filament is the second check. Moisture boils in the hot nozzle, makes bubbles and leaves rough, weak walls. Dry the spool following the filament maker's temperature, then keep it sealed with desiccant.

## Step 2: confirm the slicer settings

Open the filament profile and check the diameter is 1.75 mm for almost all modern printers. Then check the flow rate (sometimes called extrusion multiplier) hasn't been lowered by an old profile. If you changed the nozzle size, make sure the slicer knows: a 0.6 mm nozzle profile on a 0.4 mm nozzle, or the reverse, causes extrusion problems. Our [nozzle size guide](/en/blog/3d-printer-nozzle-size-guide/) explains how each size changes flow.

## Step 3: clear a partial clog

A partial clog lets some plastic through, so the printer still prints, just badly. Do a **cold pull**: heat the nozzle to printing temperature, push some filament through by hand, cool to about 90°C for PLA (higher for PETG and nylon cleaning filament), then pull the filament out firmly. Repeat until the tip comes out clean and shaped like the inside of the nozzle. If that fails, replace the nozzle; they are cheap and wear out, especially with glow-in-the-dark, wood-filled or carbon-fiber filaments.

## Step 4: raise the temperature

If the nozzle is at the bottom of the filament's range, the plastic is too thick to flow at your print speed. Raise it 5 to 10°C and print a small test. Don't go above the filament maker's maximum, and remember that hotter plastic strings more.

## Step 5: check the extruder grip

Look at the filament after it passes the extruder. Deep bite marks or ground plastic dust mean the gears are slipping. Clean the gears with a small brush, and set the tension so the gears bite without crushing the filament. A clicking sound from the extruder means it's skipping steps because the plastic can't get out fast enough: that points back to a clog, a low temperature or too much speed.

## Step 6: calibrate the flow rate

Once the hardware is right, calibrate flow. Most slicers (OrcaSlicer, Bambu Studio, Creality Print, Snapmaker Orca, Flashforge Orca-Flashforge) include a flow-rate calibration that prints a set of test squares at different flow values. Pick the square with the smoothest top surface and no gaps, and save that value in your filament profile. Our [printer calibration guide](/en/blog/how-to-calibrate-a-3d-printer/) covers the full order of tests.

Older guides tell you to calibrate e-steps by marking filament 100 mm above the extruder. That is still valid on older Marlin printers, but most current printers ship with tuned extruders and automatic flow calibration, so start with the slicer's flow test.

## Step 7: slow down, or raise the flow limit

Fast printers can move faster than their hotend can melt plastic. Every hotend has a maximum volumetric flow, measured in cubic millimeters per second. If you only see gaps on big infill areas or fast outer walls, lower the speed for those features, or set a lower maximum volumetric speed in the filament profile so the slicer slows down for you. A larger or high-flow nozzle helps for big, fast prints.

## Step 8: check for heat creep

If under-extrusion appears 20 minutes to an hour into a print, especially with PLA inside an enclosure, heat may be softening the filament above the melt zone so it jams. Make sure the hotend's heatsink fan runs all the time, clean any dust from it, and open the enclosure lid or door for PLA.

## Step 9: check the first layer

A nozzle that is too close to the bed squashes the first layer and blocks flow, which can look like under-extrusion on layer one. Re-run bed leveling or adjust Z offset. See [why your first layer isn't sticking](/en/blog/how-to-fix-first-layer-not-sticking/) for the full method.

## Printers that make this easier

Newer printers measure and correct flow automatically, which removes several of the steps above. These three are popular choices, with prices from the official US stores on 26 December 2026.

### Flashforge AD5X

{{product: flashforge-ad5x}}

A four-color CoreXY printer for $359 with automatic leveling and a quick-swap nozzle, which makes replacing a worn or clogged nozzle a short job. It's a good value pick if you want color printing without a big budget.

### Creality K2 Combo

{{product: creality-k2-combo}}

Creality's K2 Combo comes with the CFS multi-color unit for $499 at the official store. It runs automatic calibration and has filament run-out and tangle detection in the CFS, which catches the snag-and-starve problem from step 1 before it ruins a print.

### Snapmaker U1

{{product: snapmaker-u1}}

The Snapmaker U1 has four separate toolheads instead of one nozzle that swaps filaments, so each color has its own short path and there is far less purge waste. It's $699 at Snapmaker's store. Each toolhead still needs the same checks above if one color starts printing thin.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### What does under-extrusion look like?

Gaps between lines on top surfaces, thin or missing walls, holes in the infill and weak layers that split apart. Prints often feel lighter than they should.

### Can under-extrusion be caused by the slicer?

Yes. A wrong filament diameter, a low flow rate, a nozzle size that doesn't match the profile, or a print speed above the hotend's melting limit all cause under-extrusion with perfect hardware.

### Why does my printer under-extrude halfway through a print?

The most common reasons are a tangled or snagged spool, heat creep in an enclosed printer, a clog building up from debris, or extruder gears that have ground into the filament.

### Is over-extrusion the opposite problem?

Yes. Over-extrusion pushes out too much plastic, causing blobs, rough walls and parts that don't fit. Flow-rate calibration fixes both.

### How often should I replace a 3D printer nozzle?

Brass nozzles can wear out within a few spools of abrasive filament such as carbon-fiber or glow-in-the-dark PLA. With plain PLA they last much longer. Replace one if cold pulls don't fix thin extrusion or if the tip looks worn.
