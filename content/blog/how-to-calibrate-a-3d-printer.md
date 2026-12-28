---
title: How to calibrate a 3D printer: the 7 tests that matter, in the right order (2026)
strapline: Bed level, Z offset, temperature, flow, pressure advance, retraction and dimensions. What each test fixes, how to run it, and which ones your printer already does for you.
description: How to calibrate a 3D printer step by step: bed levelling, Z offset and first layer, temperature tower, flow rate, pressure advance, retraction and dimensional accuracy, with the order to run them in.
date: 2026-12-23
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, bambu-lab-p2s, creality-k2-combo, snapdryer-bundle
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores as listed in our product pages on 23 December 2026.*

Most "my printer is broken" problems are really calibration problems. A first layer that won't stick, gaps in the top surface, blobs on corners, strings between parts and holes that come out too small all trace back to a handful of settings. The good news is that you only need to run seven tests, and modern printers such as the [Snapmaker U1](/en/review/snapmaker-u1/) and [Bambu Lab P2S](/en/review/bambu-lab-p2s/) do several of them automatically.

The order matters. Each test depends on the one before it: there is no point tuning retraction while the nozzle is too far from the bed, or measuring a calibration cube while the flow rate is wrong.

> **Key takeaways**
> - Calibrate in this order: **bed level, Z offset, temperature, flow, pressure advance, retraction, dimensions**.
> - **Dry your filament first.** Wet filament makes every test give the wrong answer.
> - Run the temperature, flow and retraction tests **once per filament brand and type**, not once per printer.
> - Printers with automatic calibration still need a **first-layer check** and a **temperature test** for new filament.
> - Change **one setting at a time** and write down what you changed.

## Before you start: three things to check

Calibration tunes settings. It can't fix loose parts or wet plastic, so start with these:

1. **Mechanical check.** Push gently on the print head and the bed. Nothing should rock or click. On bed-slingers, tighten the eccentric nuts on the bed wheels until the bed slides smoothly with no wobble. Check that belts are firm and twang when plucked.
2. **Clean bed.** Wash a PEI sheet with warm water and dish soap, then wipe with isopropyl alcohol. Fingerprints are the most common cause of poor first-layer adhesion.
3. **Dry filament.** PLA left out for weeks, and nearly any PETG, nylon or TPU, absorbs moisture that turns into steam in the nozzle. You get stringing, bubbles and rough walls that look like calibration problems. Our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/) covers temperatures and times; a heated dry box such as the [SnapDryer bundle](/en/review/snapdryer-bundle/) can keep spools dry while you print.

Then update your printer's firmware and slicer. Many calibration routines, and the default profiles they start from, improve between versions.

## The calibration order at a glance

| Step | What it fixes | Run it when |
|---|---|---|
| 1. Bed levelling | Uneven first layer from one corner to another | New printer, after moving it, after changing the bed |
| 2. Z offset | First layer too squashed or not sticking | New printer, new nozzle, new build plate |
| 3. Temperature tower | Weak layers, stringing, poor bridges | Every new filament brand or type |
| 4. Flow rate | Gaps in top surfaces, or ridges and overflow | Every new filament brand or type |
| 5. Pressure advance | Bulging corners, thin spots after corners | New filament type, new nozzle |
| 6. Retraction | Strings and blobs between parts | New filament type, after hotend changes |
| 7. Dimensional check | Holes too small, parts not fitting together | Once, then when parts need to fit |

## Step 1: level the bed

The nozzle has to stay the same distance from the bed across the whole plate. If one corner is low, the first layer there is thin and peels; if one is high, it is squashed or the nozzle scrapes.

**Automatic levelling.** Most printers sold today probe the bed and build a height map that the firmware follows as it prints. The [Snapmaker U1](/en/review/snapmaker-u1/) lists automatic calibration among its features, and Bambu Lab printers probe the bed before each print by default. On these printers, your job is simply to let the routine run after you move the machine or swap the plate.

**Manual levelling.** On printers with knobs under the bed, heat the bed to printing temperature first, because the plate changes shape slightly as it warms. Home the axes, move the nozzle over each corner in turn and adjust the knob until a sheet of printer paper drags slightly between nozzle and bed. Go around the corners twice; adjusting one moves the others a little.

**How to check it.** Print a single-layer square that covers most of the plate, or five small squares in the corners and centre. Every square should look the same: flat, slightly squished lines that touch each other with no gaps.

## Step 2: set the Z offset (the first layer)

Levelling makes the bed even. The Z offset sets how close the nozzle actually sits to it. This one number decides whether your first layer sticks.

Print a first-layer test (most slicers include one, or use a large single-layer square) and look closely:

- **Too high:** round lines with gaps between them that you can pull up like spaghetti. Lower the nozzle in small steps, usually 0.02 mm at a time.
- **Too low:** a very thin, transparent layer, rough ridges, or a nozzle that drags and leaves grooves. Raise it.
- **Right:** flat lines that merge into a smooth sheet, with a slight sheen, and no gaps when you run a fingernail across it.

Most printers let you "babystep" the Z offset while the first layer prints, so you can watch it change. Save the final value. You will need to repeat this after changing nozzles or build plates, because they are not all exactly the same height. On toolchangers with several nozzles, such as the U1's four toolheads, the printer's own calibration handles the offsets between heads; check that each colour's first layer looks the same on your first multi-colour print.

## Step 3: print a temperature tower

Every filament has a range on its label, often 190 to 230 °C for PLA. The best temperature for your printer, nozzle and speed is somewhere inside it. A temperature tower prints the same small test block at a different temperature every few millimetres.

How to run it:

1. Download a temperature tower model, or use your slicer's built-in calibration (OrcaSlicer, Bambu Studio and recent Cura versions include one).
2. Set the range to cover the label, for example 230 °C at the bottom down to 190 °C at the top in 5 °C steps.
3. Print at your normal speed. Temperature needs rise as you print faster.

How to read it: choose the coolest section that still has strong layers (try snapping the tower by hand), clean bridges and sharp overhangs. Hotter sections bond better but string more and droop on overhangs. If two sections look the same, choose the hotter one for strength or the cooler one for fewer strings.

Write the result in your filament profile. Different brands of "PLA" can differ by 15 °C or more.

## Step 4: calibrate the flow rate

Flow rate (also called extrusion multiplier) scales how much plastic the printer pushes out. Too low and the top surfaces show gaps and parts are weak. Too high and you get ridges, blobs, a rough top surface and holes that shrink.

The modern method, used by OrcaSlicer's flow calibration, prints a set of small flat squares with slightly different flow values. You pick the one with the smoothest top surface: no gaps between lines, and no raised ridge where lines overlap. Enter that value in the filament profile.

The older method prints a single-wall cube and measures the wall with calipers against your line width. It works, but it is sensitive to how hard you squeeze the calipers. Either way, check flow after the temperature, because hotter plastic flows a little more easily.

Some printers measure flow for you. Bambu Lab printers can run a flow dynamics calibration with their sensors, and other printers with load cells or lidar do similar checks. These are good starting points, but a manual test is still worth doing for a filament you print often.

## Step 5: tune pressure advance

Plastic in a hot nozzle behaves like toothpaste: pressure builds up as the printer speeds up and lingers when it slows down. Without compensation, corners bulge (too much plastic as the head slows) and lines thin out just after corners (too little as it speeds up). Pressure advance (Klipper) or linear advance (Marlin) predicts this and adjusts the extruder ahead of time.

Run your slicer's pressure advance test. The most common versions print a set of lines or a tower with the value increasing as it goes up. Look for the band where lines are even in width from start to end and corners are sharp without bulges. Enter that value per filament.

Fast CoreXY printers such as the [Creality K2 Combo](/en/review/creality-k2-combo/) and the U1 depend on this setting more than slow machines, because they change speed so often. Our [3D printer speed explainer](/en/blog/3d-printer-speed-explained/) covers why acceleration matters more than top speed.

## Step 6: test retraction

Retraction pulls the filament back a little before each travel move, so the nozzle doesn't ooze strings across the gap. Too little retraction leaves cobwebs; too much can cause gaps, clogs or grinding.

Print a retraction test (two or more thin towers set apart) and change one thing at a time:

1. **Retraction distance.** Direct-drive extruders typically need around 0.4 to 1 mm. Bowden setups need more, often 3 to 6 mm. Change it in 0.2 mm steps.
2. **Retraction speed.** Start around 30 to 40 mm/s and adjust.
3. **Travel settings.** Turn on "avoid crossing walls" or combing so the nozzle travels over the part rather than across open air, and add a wipe move.

If strings remain after the temperature and retraction tests, the filament is almost always wet. Our [stringing guide](/en/blog/how-to-fix-3d-print-stringing/) goes through the full checklist.

## Step 7: check dimensional accuracy

Now print a 20 mm calibration cube and measure it with digital calipers in X, Y and Z. A reading within about 0.1 to 0.2 mm is normal for FDM.

What to change if it is off:

- **All axes a little large, with rough faces:** flow is still too high. Go back to step 4.
- **Outer size right but holes too small:** this is normal for FDM, because the slicer's straight-line segments sit inside the curve. Use the slicer's "hole horizontal expansion" or "XY hole compensation" setting rather than changing steps per mm.
- **One axis consistently off by a percentage on large parts:** check the belt tension first. Only adjust steps per mm, or the slicer's shrinkage compensation, if a large part (100 mm or more) is off by the same percentage every time. Some materials, like ABS and ASA, shrink as they cool.

## Printers that do most of this for you

If you would rather spend your time printing than tuning, look for these features:

{{product: snapmaker-u1}}

The Snapmaker U1 is a four-toolhead CoreXY printer at $699. It lists smart automatic calibration, and because each colour has its own nozzle, you calibrate each toolhead's filament profile once rather than fighting purge settings.

{{product: bambu-lab-p2s}}

The P2S probes the bed and can run flow and vibration calibration before printing. It is a good choice if you want strong defaults and very little manual tuning.

{{product: creality-k2-combo}}

The K2 Combo adds a four-colour CFS unit and automatic calibration. Like the others, it still benefits from a temperature tower when you change filament brands.

{{product: snapdryer-bundle}}

Dry filament makes every calibration result reliable. A heated dryer pays for itself in failed prints you don't have to repeat.

## A simple calibration routine for every new spool

Once a printer is set up, you rarely need all seven steps again. For a new filament brand or type:

1. Dry it if it has been open, or if it is PETG, nylon or TPU.
2. Print a temperature tower.
3. Run a flow test.
4. Run a pressure advance test if your printer supports it.
5. Print one real part and check the first layer.

Save each result as a named filament profile, such as "Brand X PLA matte, 210 °C, flow 0.97, PA 0.03". After a few spools you will have a library you can reuse.

## Common calibration mistakes

- **Changing several settings at once.** You won't know which change fixed the problem, or which one caused the new one.
- **Calibrating with wet filament.** Results will be wrong and won't repeat once the spool is dried.
- **Using one profile for every PLA.** Matte, silk and "high speed" PLA behave very differently.
- **Changing steps per mm to fix small holes.** Use hole compensation instead.
- **Skipping the first layer check after an automatic routine.** Sensors make a good estimate, not a guarantee.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

**How often should I calibrate my 3D printer?**
Run the full sequence on a new printer and after major changes such as a new hotend, nozzle or build plate. Run the temperature and flow tests for each new filament brand or type. Check the first layer whenever you move the printer.

**What is the most important calibration?**
The first layer: bed level plus Z offset. Most failed prints start there.

**Do printers with auto-calibration still need manual tuning?**
Less, but some. Automatic levelling and flow checks are good starting points. A temperature tower and a quick first-layer check are still worth doing for new filament.

**Why do my holes come out too small?**
That is normal for FDM printing. Use your slicer's hole compensation setting rather than changing steps per millimetre.

**Should I calibrate each colour on a multi-colour printer?**
Calibrate each filament type you load. On a toolchanger like the U1, each toolhead prints its own filament, so each one should use the correct filament profile.
