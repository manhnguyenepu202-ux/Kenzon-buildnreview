---
title: How to fix blobs and zits on 3D prints: seams, retraction and pressure advance (2026)
strapline: Little bumps on the walls of your prints come from pressure in the nozzle at the start and end of each layer. Here's how to find the cause and tune it out.
description: How to fix blobs and zits on 3D prints. Hide or align the seam, tune retraction, wipe and coasting, calibrate pressure advance and flow, and dry wet filament.
date: 2026-12-27
topic: How-to
cover: anycubic-kobra-s1-combo
related: anycubic-kobra-s1-combo, flashforge-adventurer-5m, snapmaker-u1
---
*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores on 27 December 2026.*

**How do you fix blobs and zits on 3D prints?** Blobs and zits are small bumps where the nozzle starts or stops a perimeter. They come from **pressure left in the nozzle** at those moments. Fix them by moving the **seam** to a hidden spot or aligning it, tuning **retraction** (distance and speed), turning on **wipe** and trying **coasting**, calibrating **pressure advance** (or linear advance) and **flow**, and **drying** filament that pops and spits. Change one setting at a time and print a small test each time.

A blob is the most common surface flaw on a well-tuned printer, because it's caused by tiny timing errors in extrusion, not by a broken part. The good news is that the fixes are all in your slicer, and most take a single test print to confirm.

> **Quick answer**
> 1. Look at where the blobs sit: on a seam line, scattered, or after travel moves.
> 2. Set the seam to Aligned, Rear or Sharpest corner.
> 3. Calibrate flow so you aren't over-extruding.
> 4. Run a pressure advance (linear advance) test.
> 5. Tune retraction distance and speed with a retraction tower.
> 6. Turn on wipe; try a little coasting.
> 7. Dry the filament if it crackles or blobs randomly.

![Anycubic Kobra S1 Combo enclosed 3D printer](https://cdn.shopify.com/s/files/1/0983/5354/5535/files/641067c3a2b8d362d5b4797c26c75d92_8ad6a20d-b750-4776-917c-fdbc8fb96164.jpg?v=1791857951)

## Blobs vs zits vs stringing

| Flaw | What it looks like | Usual cause |
|---|---|---|
| Zits | Small pimples scattered across walls | Many retractions and restarts, often from a random seam |
| Seam blobs | A line of bumps running up one side | Each layer starts and ends at the same spot with extra pressure |
| Blobs after travel | A lump where the nozzle lands after a move | Oozing during travel, then a burst when extrusion restarts |
| Stringing | Thin hairs between parts | Oozing during travel moves |

Stringing and blobs share causes, so many of the fixes overlap. If you also see hairs between parts, read our [stringing guide](/en/blog/how-to-fix-3d-print-stringing/) next.

## Step 1: Find the pattern

Look at the print under a light raking across the surface. If the bumps run up one vertical line, it's the **seam**. If they're scattered evenly, your seam setting is probably **Random**, or there are many retractions. If they appear only where the nozzle lands after a travel move, the issue is **oozing and restart**. If they appear anywhere, with popping sounds while printing, suspect **wet filament**.

## Step 2: Control the seam

Every closed loop has to start somewhere. Your slicer decides where with a seam setting:

| Seam setting | Result | Use when |
|---|---|---|
| Aligned | One straight seam line | Most parts; easy to sand or face to the back |
| Rear | Seam on the back of the model | Display pieces |
| Sharpest corner / Nearest | Hidden in corners | Boxy parts with corners |
| Random | Zits spread across the surface | Round parts where a line looks worse |

On most prints, **Aligned** or **Sharpest corner** looks cleanest. **Random** trades one obvious line for many small zits, which is why it so often causes them. Some slicers also offer **scarf seams**, which taper the start and end of a loop over a short distance. They can make the seam much less visible on smooth, round walls.

## Step 3: Calibrate flow

Over-extrusion leaves extra plastic that has to go somewhere, and it piles up at the seam. Print a flow or extrusion multiplier test in your slicer's calibration menu and pick the setting with the smoothest top surface and no gaps. Our [calibration guide](/en/blog/how-to-calibrate-a-3d-printer/) walks through the full order: e-steps or rotation distance, flow, temperature, then pressure advance and retraction.

## Step 4: Tune pressure advance

Filament is slightly elastic and the melt zone holds pressure. When the nozzle slows for a corner or stops at the end of a loop, that stored pressure keeps pushing plastic out, and when it starts again it lags. **Pressure advance** (Klipper and many slicers) or **linear advance** (Marlin) predicts that lag and adjusts extrusion ahead of time. A correct value removes bulging corners and most seam blobs.

1. Open your slicer's pressure advance calibration (often a tower or a pattern of lines).
2. Print it with the filament you'll use.
3. Pick the value where corners are sharp and lines are even.
4. Save it to that filament profile, since each material differs.

Many newer printers calibrate this automatically. Check your printer's menu before printing tests by hand.

{{product: anycubic-kobra-s1-combo}}

### Example: Anycubic Kobra S1 Combo

The **Kobra S1 Combo** is an enclosed CoreXY printer with a 250 × 250 × 250 mm build volume, sold with the ACE 2 Pro multi-color unit, which also dries filament. An enclosure keeps temperature steady, which helps materials that blob or warp when the room is drafty. Anycubic's US store listed it at **$459** (list $571) on 27 December 2026.

## Step 5: Tune retraction

Retraction pulls the filament back before a travel move so the nozzle doesn't ooze. Too little and you get blobs where it lands; too much and you can get gaps or a "dent" at the seam.

| Setup | Typical starting distance | Typical speed |
|---|---|---|
| Direct drive | 0.5 to 2 mm | 25 to 45 mm/s |
| Bowden | 3 to 6 mm | 35 to 60 mm/s |

These are starting points. Print a retraction tower, change one value per section and keep the cleanest. Check your printer's default profile first; many direct drive machines ship close to their best value.

Two related settings help:

- **Wipe:** the nozzle moves along the perimeter while it retracts, smearing the last bit of ooze into the wall instead of leaving it as a blob.
- **Coasting:** the extruder stops a short distance before the end of the loop and lets pressure finish the line. Use small values; too much leaves a gap at the seam.

{{product: flashforge-adventurer-5m}}

### Example: Flashforge Adventurer 5M

The **Adventurer 5M** is an open-frame CoreXY printer with a 220 mm cube build volume, a direct drive extruder, automatic bed leveling and a quick-release nozzle, with a listed top speed of 600 mm/s. At high speed, pressure advance matters even more because the printer starts and stops harder. Flashforge's US store listed it at **$259** (list $399) on 27 December 2026.

## Step 6: Lower the temperature a little

Hot, runny plastic oozes more. Drop the nozzle temperature 5 °C at a time, staying within the filament's range on the spool, and stop when layers still bond firmly. A temperature tower makes this a one-print test.

## Step 7: Dry the filament

Filament that has absorbed moisture boils in the nozzle. You'll hear crackles or pops and see random blobs, rough walls and extra stringing. Nylon, TPU, PETG and PVA are most sensitive, but even PLA suffers in a humid room. Our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/) gives times and temperatures for each material.

## Step 8: Check the hardware

If slicer changes don't help, look at the printer:

- **Partial clog:** uneven flow can cause both gaps and blobs. See [how to fix a clogged nozzle](/en/blog/how-to-fix-a-clogged-3d-printer-nozzle/).
- **Worn nozzle:** brass nozzles wear quickly with abrasive filaments, which changes flow. Our [nozzle size guide](/en/blog/3d-printer-nozzle-size-guide/) explains when to swap.
- **Plastic stuck to the nozzle:** a dirty nozzle drags old plastic and drops it on the print. Clean it while hot.
- **Loose belts:** they can make corners and seams wobble.

{{product: snapmaker-u1}}

### Example: Snapmaker U1

Multi-color printers add more starts and stops, so seams and blobs matter more. The **Snapmaker U1** uses four independent toolheads, so it switches colors by changing heads instead of pushing old filament out of one nozzle. Idle toolheads still need to be kept from oozing, so prime towers and wipe settings help. Snapmaker's US store listed it at **$699** (list $999) on 27 December 2026.

## Quick fixes by symptom

| Symptom | Try first |
|---|---|
| Line of bumps up one side | Seam to Sharpest corner or Rear; tune pressure advance |
| Zits all over | Change seam from Random to Aligned; reduce retractions |
| Lump after each travel | Retraction distance and speed; wipe on |
| Bulging corners | Pressure advance; lower outer wall speed |
| Random blobs with popping | Dry the filament |
| Blobs plus gaps | Check for a partial clog; calibrate flow |

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### What causes blobs on 3D prints?

Extra pressure in the nozzle when a perimeter starts or stops, usually from retraction settings, pressure advance, over-extrusion or wet filament.

### What's the difference between zits and blobs?

Zits are small scattered bumps, often from a random seam. Blobs are bigger lumps, often at the seam or after a travel move.

### Does a random seam cause zits?

Often, yes. Random seam spreads the start points across the surface. Aligned or Sharpest corner keeps them in one less visible place.

### Will pressure advance fix blobs?

It fixes many seam and corner blobs by balancing extrusion when the nozzle speeds up and slows down. Calibrate it for each filament.

### Should I use coasting?

Try small values if wipe and pressure advance aren't enough. Too much coasting leaves a gap at the seam.

### Can wet filament cause blobs?

Yes. Moisture boils in the hot end and causes pops, random blobs and rough walls. Dry the spool before you tune anything else.
