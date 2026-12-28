---
title: How to fix Z banding on 3D prints: lead screws, layer height and temperature (2026)
strapline: Regular ridges or stripes running around your prints usually trace back to the Z axis, the layer height or a heater that can't hold steady. Here's how to find which one.
description: How to fix Z banding (Z wobble) on 3D prints. Check lead screws and couplers, level the gantry, use full-step layer heights, tune bed and nozzle PID, and rule out extrusion.
date: 2026-12-27
topic: How-to
cover: creality-k2-combo
related: creality-k2-combo, flashforge-ad5x, anycubic-kobra-s1-combo
---
*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores on 27 December 2026.*

**How do you fix Z banding on 3D prints?** Z banding shows up as **horizontal ridges or stripes** that repeat up the walls of a print. Fix it by checking the **Z axis mechanics** first (lead screw straightness, couplers, wheels or rails, and a level gantry on dual-Z printers), then setting a **layer height that matches your Z motor's step size**, then tuning **bed and nozzle temperature control (PID)** so heat doesn't swing, and finally ruling out **extrusion** problems like wet filament or a slipping extruder. Measure the spacing between bands; it tells you which cause to chase.

Z banding is one of the few print flaws you can often diagnose with a ruler. A mechanical problem repeats at a fixed distance tied to the lead screw, while temperature and extrusion problems tend to look irregular. Start with the cheap checks and change one thing at a time.

> **Quick answer**
> 1. Measure the distance between bands.
> 2. If it matches the lead screw pitch (often 2, 4 or 8 mm), inspect the Z screw, coupler and nut.
> 3. Make sure the gantry is level and both Z screws turn together.
> 4. Use layer heights that are a whole number of Z full steps (0.04 mm multiples on many printers).
> 5. Run PID tuning for the bed and hot end.
> 6. Dry filament and check the extruder isn't slipping.
> 7. Print a tall test cylinder after each change.

![Creality K2 Combo enclosed CoreXY 3D printer with multi-color system](https://cdn.shopify.com/s/files/1/0893/0603/8637/files/K2_Combo-_1.png?v=1762073455)

## What Z banding looks like

| Pattern | What you see | Most likely cause |
|---|---|---|
| Even bands at a fixed spacing | Ridges every few millimeters, like a screw thread | Lead screw wobble, bent screw, loose coupler or nut |
| Bands on one side only | Stripes stronger on the left or right | Gantry not level, dual Z screws out of sync, binding wheel |
| Irregular bands | Stripes that come and go | Bed or hot end temperature swinging, inconsistent extrusion |
| Fine, regular texture on every layer | A slightly ribbed surface | Layer height not matched to Z steps, or microstepping |
| Shiny and dull bands | Bands that change gloss, not shape | Speed or cooling changes between layers, or temperature drift |

If the layers look shifted sideways rather than ribbed, that's a different problem; see our [layer shifting guide](/en/blog/how-to-fix-3d-print-layer-shifting/).

## Step 1: Measure the band spacing

Print a tall, simple test like a 20 mm wide, 60 mm tall cylinder in vase mode or with 2 walls. Use calipers to measure several bands and divide by the count. Compare it with your lead screw's **lead** (the distance the nut moves in one full turn). Many printers use T8 lead screws with an 8 mm lead; some use 2 or 4 mm. If the spacing matches, the cause is almost certainly mechanical.

## Step 2: Check the Z axis mechanics

With the printer off:

1. **Lead screw:** remove it if you can and roll it on a flat table. A bent screw wobbles visibly.
2. **Coupler:** check the set screws that join the motor shaft to the lead screw. A loose or cracked coupler causes regular bands.
3. **Brass nut:** make sure it's snug in its mount but not forced. A nut clamped off-center pushes the gantry sideways once per turn.
4. **Wheels or rails:** on V-slot printers, adjust eccentric nuts so the wheels just grip the rail. Too tight binds; too loose rocks.
5. **Lubrication:** a thin film of the grease or oil your manual recommends on the screw. Don't overdo it; excess collects dust.

Some makers add a top bearing for the lead screw. Many guides now suggest the opposite: leave the top free so a slightly bent screw can wobble without forcing the gantry.

## Step 3: Level the gantry and sync dual Z

On printers with two Z screws driven by separate motors, the gantry can drift out of level when the printer is moved by hand or loses power. Turn both screws by hand until the gantry is the same height from the frame on each side, or use the printer's Z-tilt or auto-alignment routine if it has one. A belt-linked dual Z setup should stay in sync; check the belt tension. Many enclosed CoreXY printers move the bed on several screws instead and level it automatically, which removes this step.

{{product: creality-k2-combo}}

## Step 4: Use "magic number" layer heights

Stepper motors move in full steps; microsteps between them aren't perfectly even under load. If your layer height lands between full steps, some layers are slightly thicker than others, which shows as fine banding. On a common setup with a 1.8° motor and an 8 mm lead screw, one full step moves Z by **0.04 mm**, so layer heights like **0.12, 0.16, 0.20, 0.24 and 0.28 mm** are clean multiples. Check your own printer's screw lead and motor before choosing. Many slicer printer profiles already use these values.

## Step 5: Tune temperature control

A heated bed that cycles a few degrees up and down makes the print expand and contract in step with it, which leaves bands. The same happens with a hot end that can't hold its temperature, which changes how much plastic flows.

- Run **PID tuning** for the bed and the hot end (from the printer menu or with M303 on Marlin-based firmware), then save the result.
- Watch the temperature graph during a print. Swings of more than about 1 to 2°C are worth fixing.
- Keep drafts off open-frame printers. An enclosure helps a lot.
- Check the hot end's thermistor and heater cable connections if the temperature jumps.

{{product: flashforge-ad5x}}

## Step 6: Rule out extrusion

If the bands are irregular and the Z axis is clean, look at the filament path:

- **Wet filament** pops and sputters, which shows as uneven layers. Dry the spool.
- **Extruder gears** clogged with filament dust slip now and then. Clean them with a brush.
- **Tangled or tight spools** make the extruder work harder on some layers. Check the spool turns freely.
- **Flow:** calibrate flow (extrusion multiplier) so the printer isn't over or under-extruding.
- **Speed changes:** layers of very different print times cool differently. A minimum layer time setting evens this out.

## Step 7: Print the test again

After each change, print the same test cylinder and compare it with the first. Change only one thing at a time so you know what fixed it.

{{product: anycubic-kobra-s1-combo}}

## Printers on this page

| Printer | Type | Price on 27 Dec 2026 |
|---|---|---|
| Creality K2 Combo | Enclosed CoreXY with multi-color system | $499 (Combo) |
| Flashforge AD5X | Open CoreXY with 4-color system | $359 |
| Anycubic Kobra S1 Combo | Enclosed CoreXY with ACE Pro multi-color | $459 |

Printers that move the bed on several screws and run auto-leveling routines give fewer gantry-related Z problems than older single-screw bed slingers, but every printer can still band from temperature swings or wet filament.

## Related guides

- [How to fix first layer not sticking](/en/blog/how-to-fix-first-layer-not-sticking/)
- [How to fix blobs and zits on 3D prints](/en/blog/how-to-fix-blobs-and-zits-in-3d-prints/)
- [How to fix 3D print stringing](/en/blog/how-to-fix-3d-print-stringing/)

**Shopping for a printer?** See [the best Flashforge 3D printers](/en/best/best-flashforge-3d-printers/) or [Flashforge AD5X vs ELEGOO Centauri Carbon 2 Combo](/en/compare/flashforge-ad5x-vs-elegoo-centauri-carbon-2-combo/).

## FAQ

### What causes Z banding in 3D prints?

Most often a wobbling or bent lead screw, a loose coupler or nut, an unlevel gantry, layer heights that don't match the Z motor's full steps, or bed and hot end temperatures that swing up and down.

### How do I know if it's Z wobble or temperature?

Measure the spacing between bands. If it repeats at the lead screw's lead, it's mechanical. Irregular bands point to temperature or extrusion.

### What layer height avoids Z banding?

On many printers with an 8 mm lead screw and 1.8° motors, multiples of 0.04 mm: 0.12, 0.16, 0.20, 0.24 or 0.28 mm. Check your printer's screw and motor first.

### Does PID tuning help with banding?

Yes, when the cause is a bed or hot end that can't hold a steady temperature. Tune both and save the values.

### Should the top of the lead screw be fixed?

Many guides now suggest leaving it free, so a slightly bent screw can wobble without pushing the gantry.

### Can wet filament cause banding?

It can cause irregular layers that look like banding. Dry the filament before you tune mechanical parts.
