---
title: How to 3D print in vase mode: settings, best models and fixes (2026)
strapline: Spiral vase mode prints a hollow, seamless part in one continuous line. Here is how to turn it on in each slicer, what to print and how to make the walls stronger.
description: How to 3D print in vase mode (spiralize outer contour) step by step: when to use it, slicer settings in Bambu Studio, OrcaSlicer, PrusaSlicer and Cura, nozzle and line width tips, filament choice, and fixes for holes, seams and weak walls.
date: 2026-12-24
topic: How-to
cover: bambu-lab-a1-mini
related: bambu-lab-a1-mini, bambu-lab-a1, snapmaker-u1, creality-ender-3-v3-se
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. Bambu Lab links are plain links and earn us nothing. We haven't tested these printers hands-on. Specs and prices come from the brands' official US stores and our product data, checked on 24 December 2026.*

**How do you 3D print in vase mode?** Turn on **spiral vase mode** in your slicer (called *Spiral vase* in Bambu Studio and OrcaSlicer, *Spiral vase* in PrusaSlicer and *Spiralize outer contour* in Cura). The slicer then prints a solid bottom and a **single wall** that climbs in one continuous spiral, with **no top layers, no infill and no seam**. It works for models that are one closed shape in every layer, such as vases, planters, lampshades and pen holders. For stronger walls, use a **wider line width** (about 1.5 to 2 times the nozzle size) or a 0.6 mm nozzle.

> **Quick answer**
> - **Setting:** Spiral vase / Spiralize outer contour
> - **Bottom layers:** 3 to 5 for a solid base; set to 0 for an open tube
> - **Line width:** 0.6 to 0.8 mm on a 0.4 mm nozzle for stronger walls
> - **Speed:** moderate; outer-wall speed sets the whole print
> - **Best filament:** PLA, silk PLA, PETG for watertight parts
> - **Printers:** [Bambu Lab A1 mini](/en/review/bambu-lab-a1-mini/), [Bambu Lab A1](/en/review/bambu-lab-a1/), [Snapmaker U1](/en/review/snapmaker-u1/), [Creality Ender-3 V3 SE](/en/review/creality-ender-3-v3-se/)

Vase mode is one of the most satisfying ways to use a 3D printer. Prints come out smooth with no seam line, they are fast because there is only one wall, and they use very little filament. It is also great for testing a new filament's colour or a printer's extrusion. The trade-off is that the part has only one wall and no top, so not every model works.

## What vase mode actually does

In a normal print, the nozzle finishes one layer, moves up and starts the next. That step leaves a **seam**, a small line of bumps where each layer starts. In vase mode the nozzle rises slowly and continuously as it goes around, so the wall is one long spiral. The slicer:

- prints the solid bottom layers as normal,
- then prints **one perimeter only** for the rest of the model,
- adds **no infill** and **no top layers**,
- ignores any internal walls or separate islands.

## Which models work in vase mode

A model works if every layer is a **single closed outline**. Good examples:

- vases, planters and pots
- lampshades and lantern covers
- pen and brush holders
- cups for dry items, bowls, bins
- decorative ornaments printed as hollow shells

Models that do **not** work well: anything with two separate parts on the same layer (like handles that loop out and back), text that sticks out, internal walls or a closed top. The slicer will drop those parts or join them in odd ways.

Many designers publish models made for vase mode, often labelled "vase mode" or "spiral". Search for those first.

## Design your own vase-mode model

You don't need complex CAD to make a vase-mode part. Any solid shape works, because the slicer only uses its outer surface.

- **Start with a solid:** draw a profile and revolve it, or loft between two shapes (a circle at the bottom, a star or hexagon at the top). Do not shell or hollow it; the slicer does that.
- **Add a twist:** a twisted extrusion gives the classic spiral vase look.
- **Keep overhangs under about 45 degrees:** with one wall there is nothing to support an overhang, so steep flares droop.
- **Avoid sharp inside corners:** very tight corners can leave small gaps in a single-wall print; round them slightly.
- **Check the top edge:** the spiral ends where the model ends, so a flat, level top gives the neatest finish.

Free tools such as Tinkercad, Fusion and Onshape all export the STL you need.

## Step 1: turn on vase mode in your slicer

- **Bambu Studio and OrcaSlicer:** in the Others tab, turn on *Spiral vase*. The slicer sets walls to 1, top layers to 0 and infill to 0 for you.
- **PrusaSlicer:** Print Settings > Layers and perimeters > *Spiral vase*.
- **Cura:** search for *Spiralize Outer Contour* in settings and tick it.

Check the preview before you print. You should see one continuous wall with no layer change marks.

## Step 2: set the bottom

Bottom layers decide how thick and watertight the base is.

- **3 to 5 bottom layers** gives a solid base for a planter or pen pot.
- **0 bottom layers** gives an open tube, useful for lampshades or sleeves.

For a watertight vase, use 4 or 5 bottom layers and print slightly hotter so the base fuses well.

## Step 3: make the wall stronger

A single 0.4 mm wall is thin. Two common ways to strengthen it:

- **Increase line width.** Set the outer wall line width to 0.6 to 0.8 mm on a 0.4 mm nozzle. The slicer pushes more plastic per line and the wall gets thicker. Lower the speed a little so the hotend can keep up.
- **Use a bigger nozzle.** A 0.6 mm or 0.8 mm nozzle prints thick, strong walls quickly and is ideal for large planters.

Layer height of 0.2 to 0.3 mm works well. Taller layers print faster but show more lines.

## Step 4: choose the filament

- **PLA and silk PLA:** easiest and most popular. Silk PLA gives a shiny finish that suits vases and lamps.
- **PETG:** better for parts that hold water or sit outdoors.
- **Translucent PLA or PETG:** looks great for lampshades, as the spiral glows with light behind it.
- **Marble, wood-fill and matte PLA:** decorative finishes that hide layer lines.

If you have a multi-colour printer, a single-colour wall is still the norm, because colour changes break the spiral. Gradient or multicolour filament gives colour without changes.

## Step 5: print and watch the first layers

Make sure the bed is clean and the first layer is well squished, especially for tall, narrow vases that can be knocked loose. Our [how to fix first layer not sticking](/en/blog/how-to-fix-first-layer-not-sticking/) guide covers adhesion. Slow down if the model is tall and thin, because the nozzle never stops and any wobble shows on the wall.

## Making a vase watertight

PLA vase-mode prints often seep water through tiny gaps between layers. To make a vase hold water:

- print slightly hotter and with wider lines,
- use PETG instead of PLA,
- coat the inside with a clear epoxy or food-safe sealant (do not use for drinking cups),
- or put a glass or plastic liner inside for fresh flowers.

## Common problems and fixes

- **Holes or gaps in the wall:** under-extrusion. Dry your filament, lower speed, check the nozzle is not partly clogged. See [how to dry 3D printer filament](/en/blog/how-to-dry-3d-printer-filament/).
- **Missing parts of the model:** the model has separate islands on some layers. Choose a vase-mode model or edit it.
- **Wobbly or wavy wall:** the print is too fast for a tall, thin part, or the bed is shaking. Slow down and check belts.
- **Wall too weak:** widen the line or use a bigger nozzle.
- **Stringing inside:** usually from the bottom-to-wall transition; it does not matter for most decorative parts. See [how to fix stringing](/en/blog/how-to-fix-3d-print-stringing/).

## Printers that suit vase mode

Vase mode works on any FDM printer. A larger build volume lets you print taller vases and lamps.

![Bambu Lab A1 mini 3D printer](https://store.bblcdn.com/s6/default/6bc529d0aaf44222b37af87dc414a966/A1_mini_C-compressed.jpg)

### Bambu Lab A1 mini

A compact bed-slinger with a 180 mm cube build volume and automatic calibration; good for small vases, pen pots and ornaments.

{{product: bambu-lab-a1-mini}}

### Bambu Lab A1

The full-size version with a 256 mm cube volume, better for larger planters and lampshades.

{{product: bambu-lab-a1}}

![Snapmaker U1 multi-toolhead 3D printer](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/SnapmakerU13DPrinter_2.webp?v=1784886329)

### Snapmaker U1

A four-toolhead printer, **$699** on Snapmaker's US store when we checked. Vase mode itself is single-colour, but the U1 suits makers who switch between vase prints and multi-colour work.

{{product: snapmaker-u1}}

![Creality Ender-3 V3 SE 3D printer](https://cdn.shopify.com/s/files/1/0893/0603/8637/files/Ender-3_V3_SE_03_d34494e6-bda2-4c37-831d-43310eee5762.png?v=1762200692&width=900)

### Creality Ender-3 V3 SE

A low-cost bed-slinger with a 220 x 220 x 250 mm volume; a good budget printer for learning vase mode.

{{product: creality-ender-3-v3-se}}

## Our verdict

Vase mode is quick, cheap and gives seamless, good-looking prints. Turn on spiral vase, set 3 to 5 bottom layers, widen the line for strength and pick a vase-mode model. Any calibrated FDM printer can do it; the **Bambu Lab A1 mini** is an easy small option and the **A1** handles bigger pieces.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

**What is vase mode in 3D printing?** A slicer setting that prints a model as one continuous spiral wall with a solid bottom, no infill and no top.

**Why is my vase mode print missing parts?** The model has more than one outline on some layers. Vase mode only prints a single closed outline per layer.

**Are vase mode prints watertight?** Not always. Use wider lines, PETG or a sealant on the inside.

**How do I make vase mode walls thicker?** Increase line width to 1.5 to 2 times the nozzle size, or use a larger nozzle.

**Can I print vase mode in multiple colours?** Colour changes break the spiral, so use gradient or multicolour filament instead.

**What layer height is best?** 0.2 to 0.3 mm works well for most vases.

## Sources

Printer specs from the brands' official US stores and our product data, and the Snapmaker U1 price from Snapmaker's US store, checked on 24 December 2026. Slicer setting names are from Bambu Studio, OrcaSlicer, PrusaSlicer and Cura.
