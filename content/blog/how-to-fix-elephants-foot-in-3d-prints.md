---
title: How to fix elephant's foot in 3D prints: 7 fixes that work (2026)
strapline: A bulging first few layers make parts look sloppy and stop them fitting together. Here is why it happens and how to fix it, from Z offset to a small chamfer in your model.
description: How to fix elephant's foot in 3D prints: raise the Z offset, lower bed temperature, reduce first-layer flow, use elephant foot compensation in your slicer and add a chamfer.
date: 2026-12-27
topic: How-to
cover: flashforge-adventurer-5m
related: flashforge-adventurer-5m, creality-ender-3-v3-se, creality-k2-pro-combo
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores on 27 December 2026.*

**How do you fix elephant's foot in 3D prints?** Elephant's foot is a bulge around the bottom few layers of a print, where they spread out wider than the rest of the part. Fix it in this order: **raise the Z offset** slightly so the first layer isn't squashed, **lower the bed temperature** by 5 to 10°C, **reduce first-layer flow** or line width, turn on your slicer's **elephant foot compensation**, and, for parts that must fit, **add a small chamfer** to the bottom edge of the model. Most cases come from a nozzle set too close to the bed combined with a hot bed.

The first layer is supposed to be pressed into the bed so it sticks. The trouble starts when it's pressed too hard, or when the plastic stays soft for too long on a hot bed and the weight of the layers above pushes it outward. You notice it as a lip or flare at the base of a print, edges that don't line up with a ruler, holes that are too small at the bottom and parts that won't slide together.

> **Quick answer**
> 1. Raise the Z offset by 0.02 to 0.05 mm at a time.
> 2. Lower bed temperature by 5 to 10°C (stay in the filament's range).
> 3. Reduce first-layer flow or first-layer line width.
> 4. Turn on elephant foot compensation (about 0.1 to 0.2 mm).
> 5. Add a 0.4 to 1 mm chamfer to the bottom edge of the model.
> 6. Re-level the bed and check it isn't warped.
> 7. Add more cooling after the first few layers.

![Flashforge Adventurer 5M 3D printer](https://cdn.shopify.com/s/files/1/0591/8641/3646/files/1_20af666d-49f8-4819-bbcd-ed868b64cc21.png?v=1778234609)

## Is it elephant's foot, or something else?

- **Elephant's foot:** the bottom 0.5 to 1 mm of the part bulges outward on all sides, and the rest of the wall is straight.
- **Over-extrusion:** walls are rough and too thick all the way up, not just at the bottom. Calibrate flow instead.
- **Warping:** corners lift off the bed and curl upward. See our [warping guide](/en/blog/how-to-fix-3d-print-warping/).
- **Brim or skirt left on:** a thin flat ring attached to the base. Trim it off; it's not part of the wall.

A quick test: measure the part with calipers at the bottom and 5 mm up. If the bottom is 0.2 mm or more wider and the top matches your model, it's elephant's foot.

## The 7 causes and fixes at a glance

| Cause | What you see | Fix |
|---|---|---|
| Nozzle too close to the bed | Very flat, shiny first layer; flare on all sides | Raise Z offset in small steps |
| Bed too hot | Soft bottom layers, flare grows on tall or heavy parts | Lower bed temperature 5 to 10°C |
| Too much first-layer flow | Ridges and squished lines on layer one | Lower first-layer flow or line width |
| No slicer compensation | Bottom outline slightly wide | Elephant foot compensation 0.1 to 0.2 mm |
| Sharp bottom edges in the model | Tight fit fails only at the base | Add a 0.4 to 1 mm chamfer |
| Uneven bed | Flare on one side only | Re-level, check the plate is flat |
| Weak early cooling | Soft first layers on small parts | Increase fan after layer 2 to 3 |

## Fix 1: raise the Z offset

The most common cause is a nozzle that sits too close to the bed on the first layer, which squashes the plastic sideways. Raise the Z offset (move the nozzle up) by 0.02 to 0.05 mm, print a single-layer test square, and look at it. A good first layer has lines that touch and are slightly flattened, with no gaps and no ridges. If gaps appear between the lines, you've gone too far; come back down one step.

Printers with automatic leveling still use a Z offset. Auto-leveling measures how the bed tilts; the offset decides how close the nozzle starts. If you've just changed the build plate or the nozzle, it's worth checking again. Our [first layer guide](/en/blog/how-to-fix-first-layer-not-sticking/) walks through the test print.

## Fix 2: lower the bed temperature

A hot bed keeps the bottom layers soft. Under the weight of the layers above, they slowly spread. Lower the bed temperature by 5 to 10°C, staying inside the range printed on the filament box. For PLA, many people print at 55 to 60°C; if you're at 65°C or higher, try lower. PETG and ABS need more heat, so lower in smaller steps and watch for adhesion problems. A textured PEI plate often holds well at slightly lower temperatures than a smooth one.

On enclosed printers, the chamber warms up over a long print, which keeps the base soft for longer. Opening the door or lid for PLA can help, while ABS and ASA still need the enclosure closed to avoid warping.

## Fix 3: reduce first-layer flow or line width

Many slicers print the first layer with extra flow or wider lines to help it stick. That extra plastic has to go somewhere, and it often ends up as a bulge. Look for settings like *first layer flow*, *initial layer flow* or *first layer line width*, and bring them closer to your normal values: for example, from 120% line width down to 100 to 110%, or first-layer flow from 105% to 100%.

If your whole print is over-extruded, fix overall flow first. A flow-rate calibration in the slicer takes about 15 minutes and improves every print.

## Fix 4: turn on elephant foot compensation

Most modern slicers have a setting that shrinks the outline of the first layer to cancel out the flare:

- **OrcaSlicer and Bambu Studio:** *Elephant foot compensation* in the quality settings.
- **PrusaSlicer:** *Elephant foot compensation* under Print Settings, Advanced.
- **Cura:** *Initial Layer Horizontal Expansion*; use a negative value such as -0.1 to -0.2 mm.
- **Creality Print and Flashforge Orca-Flashforge:** both are based on OrcaSlicer, so look for the same name.

Start at 0.1 mm, print a calibration cube and measure the bottom with calipers. Increase in 0.05 mm steps until the base matches the walls. Too much compensation leaves a small notch or step at the bottom.

## Fix 5: add a chamfer to the model

For functional parts, the most reliable fix is in the design. A small **45-degree chamfer** of 0.4 to 1 mm on the bottom edges removes the corner that would bulge. Parts that slide into each other, press-fit holes and lids are the main candidates. If you design in Fusion, Onshape or Tinkercad, add the chamfer to edges that touch the bed. It also makes the part easier to remove from the plate.

## Fix 6: check that the bed is level and flat

If the flare appears only on one side or one corner, the bed probably isn't level there, so the nozzle is closer on that side. Run the printer's leveling routine again, and check that the build plate is seated properly with nothing underneath it. A warped plate can't be leveled out completely; replacing it is sometimes the only fix.

## Fix 7: increase cooling after the first layers

Most slicers keep the part-cooling fan low or off for the first layer to help adhesion. Ramping it to full by layer 3 or 4 hardens the base sooner so it can carry the weight of the layers above. On small PLA parts this helps a lot; on ABS, keep cooling low and rely on the other fixes.

## Printers that make this easier

Automatic leveling, Z-offset adjustment from the screen and slicers with elephant foot compensation built in remove most of the trial and error. These three are popular picks, with prices from the official US stores on 27 December 2026.

### Flashforge Adventurer 5M

{{product: flashforge-adventurer-5m}}

A fast CoreXY printer with automatic leveling for $259 at Flashforge's store (list $399). Its slicer, Orca-Flashforge, includes elephant foot compensation, and the quick-swap nozzle makes it easy to replace a nozzle after a crash into the bed.

### Creality Ender-3 V3 SE

{{product: creality-ender-3-v3-se}}

Creality's budget bed-slinger is $169 at the official store. It has automatic leveling and Z-offset tuning, so the first-layer fixes above are quick to try. As an open bed-slinger, it doesn't trap heat around the part the way an enclosed printer can.

### Creality K2 Pro Combo

{{product: creality-k2-pro-combo}}

The K2 Pro Combo is an enclosed CoreXY printer with the CFS multi-color unit, $749 at Creality's store. Its enclosure helps with ABS and ASA, but for PLA keep the bed temperature modest and consider opening the lid on long prints to keep the base from softening.

**Shopping for a printer?** See [the best Flashforge 3D printers](/en/best/best-flashforge-3d-printers/) or [Flashforge AD5X vs ELEGOO Centauri Carbon 2 Combo](/en/compare/flashforge-ad5x-vs-elegoo-centauri-carbon-2-combo/).

## FAQ

### What causes elephant's foot in 3D printing?

Mainly a nozzle that is too close to the bed on the first layer, a bed that is too hot, and extra first-layer flow. The weight of the layers above pushes the soft bottom layers outward.

### Does elephant's foot mean my bed is too hot?

Often, but not always. Check the Z offset first. If the first layer looks very flat and shiny, the nozzle is too close; if the bottom stays soft and sags on tall parts, lower the bed temperature.

### What is a good elephant foot compensation value?

Start at 0.1 mm and measure. Most printers end up between 0.1 and 0.25 mm. Too much leaves a small notch at the bottom edge.

### Can I fix elephant's foot after printing?

You can trim or sand the bulge off with a deburring tool or a craft knife, which is fine for one-off parts. For repeat prints, fix the settings or add a chamfer.

### Does a brim cause elephant's foot?

No. A brim is a separate flat ring for adhesion. It can make the base look wider until you trim it off, but it doesn't cause the bulge.

### Is elephant's foot worse with PETG or ABS?

Those materials need hotter beds, which keeps the base soft for longer, so they can show more elephant's foot. Use compensation and a chamfer rather than dropping the bed temperature too far.
