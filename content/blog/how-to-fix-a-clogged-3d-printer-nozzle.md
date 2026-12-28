---
title: How to fix a clogged 3D printer nozzle: cold pull, heat-up push and when to replace it (2026 guide)
strapline: Under-extrusion, clicking extruders and thin, gappy layers usually point to a partial clog. Here is how to find it and clear it in the right order, from the gentlest fix to a new nozzle.
description: How to unclog a 3D printer nozzle step by step. Spot the signs, heat and push filament through, do a cold pull (atomic pull), use a cleaning needle, clear a heat-creep jam, and replace the nozzle safely, with a troubleshooting table and prevention tips.
date: 2026-12-26
topic: How-to
cover: flashforge-ad5x
related: flashforge-ad5x, creality-k2-pro-combo, snapmaker-u1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. The steps below are general guidance for FDM printers; your printer's own manual and the maker's support pages come first. Prices come from the brands' official US stores, checked on 26 December 2026.*

**How do you fix a clogged 3D printer nozzle?** Heat the nozzle to the printing temperature of the last filament (or 10 to 20 °C hotter), then push filament through by hand or use the printer's load function. If little or nothing comes out, do a **cold pull**: heat up, push filament in, cool the hotend to around 90 to 130 °C, and pull the filament out sharply so the debris comes with it. Repeat until the tip comes out clean. If that fails, clear the tip with a **cleaning needle** of the right size, and if the nozzle is damaged or the clog is in the heat break, **replace the nozzle**, following your printer's procedure.

> **Quick answer**
> - **Signs:** thin or missing layers, clicking extruder, filament grinding, curling or sideways extrusion
> - **Fix order:** hot push, cold pull, cleaning needle, then replace the nozzle
> - **Cold pull temperatures:** heat to print temperature, then pull at roughly 90 to 130 °C for PLA, higher for PETG and nylon
> - **Safety:** the hotend is above 200 °C; use the tools that came with the printer and never touch the nozzle bare-handed
> - **Prevention:** dry filament, clean filament path, correct retraction, and lower temperatures when idling

## Signs your nozzle is clogged

A full clog is obvious: nothing comes out. A **partial clog** is more common and harder to spot:

- Layers look thin, gappy or stringy even though slicer settings have not changed.
- The extruder **clicks** or skips, or you see filament dust from the gears grinding.
- Extrusion curls sideways out of the nozzle instead of falling straight down.
- First layers stop sticking because too little plastic comes out (also see [first layer not sticking](/en/blog/how-to-fix-first-layer-not-sticking/)).
- Prints fail at the same height every time, often a sign of **heat creep** rather than a clog at the tip.

Before you take anything apart, rule out the simple causes. Check that the spool can turn freely, the filament is not tangled, the bed is not too close to the nozzle on the first layer, and the extruder gears are not packed with dust.

## What causes nozzle clogs

| Cause | What happens | Typical fix |
|---|---|---|
| Wet filament | Steam and bubbles leave residue and degrade plastic | Dry the filament; see [how to dry filament](/en/blog/how-to-dry-3d-printer-filament/) |
| Dust and debris | Particles on the filament block the tip | Filament filter or a dust sponge before the extruder |
| Too-low temperature | Plastic does not melt fully | Raise temperature in 5 °C steps |
| Changing from a hot to a cooler material | Leftover high-temp plastic does not melt | Purge at the higher temperature first |
| Heat creep | Heat moves up the heat break, filament softens too early and jams | Check the hotend fan; reduce retraction; avoid long idle at temperature |
| Too much retraction | Molten plastic is pulled into the cold zone | Reduce retraction distance |
| Abrasive filaments in a soft nozzle | Brass wears, the hole changes shape | Use a hardened nozzle for carbon fibre or glow filaments |
| Burnt plastic after long idle | Plastic cooks in the nozzle | Lower to standby temperature or cool down when paused |

## Before you start: safety and tools

1. Read your printer's manual for its nozzle cleaning and replacement steps. Many current printers use quick-swap nozzles or a built-in cleaning routine.
2. Work with the printer on a stable surface and keep children and pets away.
3. The nozzle and heater block run above 200 °C. Use heat-resistant gloves or the tools supplied, never fingers.
4. Have these ready: the printer's own hex keys and spanner, a nozzle cleaning needle of the correct diameter, a brass brush, side cutters, and a length of clean PLA or nylon for cold pulls.

## Step 1: Heat it up and push

1. Heat the nozzle to the printing temperature of the filament that was last in it. If you just switched materials, use the higher of the two.
2. Unload the filament using the printer's unload function, then cut a clean, straight end.
3. Reload and push gently by hand (or use the load function). Watch the tip.
4. If filament flows straight down in a steady thread, run a short purge and test print. If it is weak or curls, move on.

Often a slightly hotter push clears small bits of old plastic. Do not keep pushing hard against a blocked nozzle: you can strip the filament or force molten plastic out of the hotend joints.

## Step 2: Do a cold pull (atomic pull)

The cold pull is the most reliable way to drag debris out of the nozzle without taking it apart.

1. Heat the nozzle to the normal print temperature for the filament you use for cleaning. Nylon is a favourite because it is tough; PLA also works.
2. Push the filament in by hand until it comes out of the tip.
3. Set the hotend to cool. With the filament still in place, wait until it reaches roughly **90 to 130 °C for PLA** (higher for nylon, follow the cleaning filament's guidance).
4. Pull the filament out firmly and quickly. The end should come out shaped like the inside of the nozzle, often with dark specks of debris.
5. Cut the end off and repeat until the tip comes out clean and light-coloured.

If your printer will not let you push filament manually through the extruder, use the load function to push and pause at the right time, or check the maker's own cleaning routine.

## Step 3: Use a cleaning needle (carefully)

With the nozzle hot and the filament unloaded, gently insert a **cleaning needle of the right diameter** (for example 0.4 mm for a 0.4 mm nozzle) from the tip, twist slightly and withdraw. Then do one more cold pull to remove what the needle loosened. Do not force a needle that is larger than the hole, as you will damage the nozzle opening.

## Step 4: Clear a heat-creep jam

If prints fail at the same height, or the filament snaps or swells above the nozzle, the jam may be in the **heat break**, not the tip.

- Make sure the **hotend cooling fan** runs whenever the hotend is hot, and clean dust off it.
- **Reduce retraction distance** and avoid long retractions on direct-drive extruders.
- Lower the printing temperature slightly for PLA, and avoid enclosed printers running too hot for PLA (crack the door or lid where the maker allows).
- If filament is stuck inside the heat break, follow the maker's disassembly instructions or contact support. Some hotends are a sealed module that is swapped as one part.

## Step 5: Replace the nozzle

If the nozzle is worn, the tip is damaged, or cold pulls do not help, replace it.

1. Check your printer's procedure. Many printers need the nozzle changed **hot** (usually around 240 to 285 °C) so the plastic softens and the thread does not seize; others have a tool-free quick-release nozzle.
2. Hold the heater block with the supplied spanner and unscrew the nozzle with a nozzle socket, if the printer uses screw-in nozzles.
3. Fit the new nozzle, snug it at temperature to the torque or feel the manual describes. Do not overtighten.
4. Reload filament, purge and run a small test print. If you changed size, update the nozzle diameter in your slicer.

## Printers that make nozzle care easier

Clogs happen on every FDM printer, but some features make them quicker to fix: tool-free or quick-swap nozzles, filament run-out and clog detection, enclosed chambers with good hotend cooling, and automatic purge routines. These three were in stock on their official US stores when we checked.

### Flashforge AD5X

{{product: flashforge-ad5x}}

A multi-colour printer with a **quick-release nozzle**, so swapping a clogged or worn nozzle is a tool-free job, according to Flashforge. It ships with a 0.4 mm nozzle, and Flashforge lists 0.25, 0.6 and 0.8 mm options, plus support for PLA, PETG, TPU 95A and carbon-fibre PLA and PETG. Flashforge listed it at $359 on 26 December 2026.

### Creality K2 Pro Combo

{{product: creality-k2-pro-combo}}

An enclosed CoreXY printer bundled with Creality's multi-colour filament system. The enclosure suits PETG, ABS and other warping filaments, which in turn means watching hotend cooling and chamber temperature if you print PLA. Creality listed the combo at $749 (from $1,099) on 26 December 2026; see its product page for the current nozzle and hotend parts.

### Snapmaker U1

{{product: snapmaker-u1}}

A tool-changing multi-material printer with four independent toolheads, so each colour or material has its own nozzle instead of flushing through one. That cuts purge waste and means a clog affects one toolhead at a time. Snapmaker listed it at $699. Our [Snapmaker U1 first-week setup guide](/en/blog/snapmaker-u1-first-week-setup-guide/) covers loading and maintenance basics.

## Troubleshooting table

| Symptom | Likely cause | What to try |
|---|---|---|
| Nothing comes out | Full clog or empty path | Hot push, then cold pulls |
| Thin, gappy layers | Partial clog or low temperature | Cold pull; raise temperature 5 °C |
| Clicking extruder | Blockage or nozzle too close to the bed | Check first layer height, then clear the nozzle |
| Fails at same height | Heat creep | Check hotend fan, reduce retraction |
| Clog after material change | Old high-temp plastic | Purge at the higher temperature |
| Clogs return quickly | Wet or dusty filament, worn nozzle | Dry filament, add a filter, replace nozzle |
| Extrusion curls sideways | Debris at the tip or damaged tip | Clean the tip; replace if damaged |

## How to prevent clogs

- Keep filament **dry and dust-free**: store it sealed with desiccant.
- **Purge** properly when changing materials, especially from hot to cool ones.
- Do not leave the hotend at full temperature for long pauses.
- Use **hardened nozzles** for abrasive filaments.
- Keep retraction moderate and tune it once; our [stringing guide](/en/blog/how-to-fix-3d-print-stringing/) shows how.
- Clean the nozzle exterior with a brass brush while warm, and add nozzle checks to your [3D printer maintenance checklist](/en/blog/3d-printer-maintenance-checklist/).
- Re-run a [calibration](/en/blog/how-to-calibrate-a-3d-printer/) after a nozzle change.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### How do I know if my 3D printer nozzle is clogged?

Look for thin or missing layers, a clicking extruder, filament grinding, or extrusion that curls sideways. When you push filament by hand at print temperature, a clear nozzle lets it flow straight down in a steady thread.

### What is a cold pull?

A cold pull (or atomic pull) means heating the nozzle, pushing filament in, letting it cool to a lower temperature, and pulling it out so the soft plastic brings debris with it. Repeat until the tip comes out clean.

### What temperature should I use for a cold pull with PLA?

Heat to your normal PLA print temperature, push the filament through, then pull at roughly 90 to 130 °C. Nylon cleaning filament uses higher temperatures; follow its instructions.

### Can I use a needle to unclog a 3D printer nozzle?

Yes, with the nozzle hot and a needle that matches the nozzle size. Follow up with a cold pull to remove the loosened debris. Do not force an oversized needle.

### Why does my nozzle keep clogging?

The most common causes are wet or dusty filament, heat creep from too much retraction or a weak hotend fan, leaving the hotend hot for long idle periods, and a worn nozzle from abrasive filaments.

### Should I replace my nozzle hot or cold?

Follow your printer's manual. Many screw-in nozzles are changed hot so plastic softens and the thread does not seize, while quick-release nozzles on some printers are designed to be swapped without tools.
