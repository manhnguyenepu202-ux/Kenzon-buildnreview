---
title: How to fix a 3D print first layer not sticking: bed, Z offset, temperature and surface (2026)
strapline: If the first layer peels, curls or drags around the bed, the print is lost before it starts. Here is how to find the cause and fix it for good.
description: How to fix a first layer that won't stick: clean the build plate, level the bed and set the Z offset, use the right bed and nozzle temperature, slow the first layer, pick the right plate surface and adhesive, and check filament and drafts.
date: 2026-12-24
topic: How-to
cover: bambu-lab-a1
related: bambu-lab-a1, bambu-lab-a1-mini, creality-ender-3-v3-se, elegoo-centauri-carbon-2-combo
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. Bambu Lab links are plain links and earn us nothing. We haven't tested these printers hands-on. Specs and prices come from the brands' official US stores and our product data, checked on 24 December 2026.*

**How do you fix a first layer that won't stick?** Work through these in order: **wash the build plate** with dish soap and water (or wipe with isopropyl alcohol), **re-level the bed** and lower the **Z offset** until the first lines are slightly squished, set the **bed temperature** to the filament maker's range, **slow the first layer** to about 20 to 30 mm/s, turn the **part fan off** for the first layer, and use the **right plate surface** (textured PEI, smooth PEI or a glue stick for PETG). Wet filament and drafts are the next suspects.

> **Quick answer**
> - **Clean:** soap and water, then don't touch the print area
> - **Z offset:** lines slightly flat and touching, no gaps
> - **Bed temp:** PLA 55–65 °C, PETG 70–85 °C, ABS/ASA 90–110 °C
> - **First layer speed:** 20–30 mm/s; fan off
> - **First layer:** a bit thicker (0.25–0.3 mm) and wider (120 percent)
> - **Surface:** textured PEI for PLA and PETG; glue stick as release for PETG on smooth PEI
> - **Printers with auto calibration:** [Bambu Lab A1](/en/review/bambu-lab-a1/), [Bambu Lab A1 mini](/en/review/bambu-lab-a1-mini/), [Creality Ender-3 V3 SE](/en/review/creality-ender-3-v3-se/), [ELEGOO Centauri Carbon 2 Combo](/en/review/elegoo-centauri-carbon-2-combo/)

The first layer is the foundation of every print. If it doesn't stick, the nozzle drags the plastic around, corners curl and the print breaks free. Nearly every case comes down to three things: a dirty bed, a nozzle that is too far from the bed, or the wrong temperature for the filament. Fix those and most adhesion problems disappear.

## Step 1: clean the build plate properly

Fingerprints and dust are the most common cause. Isopropyl alcohol removes some oils, but soap and water removes more.

- Take the plate off and wash it with **warm water and dish soap**.
- Rinse well and dry with a clean paper towel.
- **Don't touch the print area** afterwards; hold the plate by the edges.
- Between prints, a wipe with 90 percent or stronger isopropyl alcohol is enough.

If you use glue stick, wash the old glue off every few prints so it doesn't build up unevenly.

## Step 2: level the bed and set the Z offset

Even with automatic bed levelling, the printer still needs the right **Z offset**, the exact height of the nozzle above the bed for the first layer.

- **Too high:** the lines are round and lie on top of the bed. They don't stick and peel up easily.
- **Too low:** the nozzle scrapes, the lines look transparent or rough, and filament may not come out at all.
- **Just right:** the lines are slightly flattened and touch each other with no gaps between them.

Print a single-layer test square or the printer's built-in first-layer test, and adjust the Z offset in 0.02 to 0.05 mm steps while it prints. On manual-levelling printers, level all four corners with a sheet of paper first, then fine-tune with the Z offset.

Our [how to calibrate a 3D printer](/en/blog/how-to-calibrate-a-3d-printer/) guide covers the full calibration routine.

## Step 3: set the right temperatures

- **Bed temperature:** use the filament maker's range. Roughly 55–65 °C for PLA, 70–85 °C for PETG, 90–110 °C for ABS and ASA, 30–60 °C for TPU.
- **Nozzle temperature:** for the first layer, 5 °C hotter than the rest of the print helps the plastic flow and bond.
- **Let the bed heat soak:** wait a few minutes after the bed reaches temperature, especially on larger beds, so the whole surface is warm.

Too hot a bed can also cause problems with PLA, making the first layer soft and causing "elephant's foot". Stay within the range.

## Step 4: slow down the first layer

A fast first layer doesn't have time to bond.

- Set **first layer speed to 20–30 mm/s** (slower on budget printers).
- Set the **first layer height** a little thicker, such as 0.25–0.3 mm, so it is more forgiving of small level errors.
- Set the **first layer line width** to about 120 percent for more contact area.
- Turn the **part cooling fan off** for the first layer, and ramp it up over the next few layers.

## Step 5: pick the right plate surface

Different surfaces suit different materials.

- **Textured PEI:** grips PLA and PETG well when hot and releases them when cool. The most forgiving surface for beginners.
- **Smooth PEI:** gives a glossy bottom. Grips PLA strongly; PETG can stick too hard, so use a thin layer of glue stick as a release agent.
- **Glass:** flat but needs glue stick or hairspray for most materials.
- **Engineering or cool plates:** follow the printer maker's guide for which filaments to use.

A worn PEI sheet loses grip over time. If cleaning doesn't help and the surface looks dull or scratched, replace it.

## Step 6: use adhesion helpers when needed

- **Brim:** adds a few millimetres of extra lines around the base. Great for small contact areas and tall parts.
- **Glue stick:** a thin, even layer helps PETG release and helps ABS and nylon stick.
- **Mouse ears:** small discs at sharp corners for parts that tend to lift.
- **Raft:** only as a last resort, because it leaves a rough bottom.

## Step 7: check the filament and the room

- **Wet filament** pops and oozes and lays down an uneven first layer. Dry it; see [how to dry 3D printer filament](/en/blog/how-to-dry-3d-printer-filament/).
- **Drafts** from a window, fan or air conditioner cool the bed edge unevenly. Move the printer or use an enclosure.
- **Old or cheap filament** with inconsistent diameter can under-extrude on the first layer.

## Step 8: check the hardware

If the first layer is good in some areas and bad in others:

- the bed may be **warped**; auto-levelling mesh helps, but a badly bent bed needs replacing,
- the **plate may not sit flat** because of debris under a magnetic sheet,
- a **partly clogged nozzle** may be under-extruding,
- on bed-slingers, check the bed wheels are snug and the bed doesn't wobble.

## A first-layer routine before every print

Build these into a habit and most failed starts disappear:

1. Wipe the plate with isopropyl alcohol (wash it with soap every week or two).
2. Check the plate sits flat with nothing underneath it.
3. Let the bed reach temperature and wait a minute or two.
4. Watch the first layer go down. Stop the print straight away if lines are round, gapped or dragging.
5. Adjust the Z offset live if your printer allows it, then save the new value.

Two minutes of watching the first layer saves hours of failed prints.

## Common first-layer problems at a glance

| What you see | Likely cause | Fix |
|---|---|---|
| Round lines with gaps between them | Nozzle too high | Lower Z offset |
| Rough, see-through or missing lines | Nozzle too low | Raise Z offset |
| Corners lift after a few layers | Cooling or drafts | Fan off early, brim, block drafts |
| Sticks in one area, not another | Uneven bed or dirty spot | Clean, re-level, check plate |
| PETG rips the PEI surface | Sticks too hard | Glue stick as release layer |
| Lines drag and bunch up | Bed dirty or too cold | Wash plate, raise bed temp |

## Printers that make the first layer easier

Modern printers with automatic levelling and Z-offset calibration remove most of the guesswork.

### Bambu Lab A1

A full-size bed-slinger with fully automatic calibration, including the first layer. A textured PEI plate comes with it.

{{product: bambu-lab-a1}}

![Bambu Lab A1 mini 3D printer](https://store.bblcdn.com/s6/default/6bc529d0aaf44222b37af87dc414a966/A1_mini_C-compressed.jpg)

### Bambu Lab A1 mini

The small version (180 mm cube) with the same automatic calibration; the easiest first printer for adhesion.

{{product: bambu-lab-a1-mini}}

![Creality Ender-3 V3 SE 3D printer](https://cdn.shopify.com/s/files/1/0893/0603/8637/files/Ender-3_V3_SE_03_d34494e6-bda2-4c37-831d-43310eee5762.png?v=1762200692&width=900)

### Creality Ender-3 V3 SE

A budget printer with auto bed levelling and automatic Z offset, which takes away most manual levelling.

{{product: creality-ender-3-v3-se}}

![ELEGOO Centauri Carbon 2 Combo 3D printer](https://cdn.shopify.com/s/files/1/0296/9026/5648/files/2.CC2C_14343a32-ac78-462b-b591-86ef465122ed.jpg?v=1772439271)

### ELEGOO Centauri Carbon 2 Combo

An enclosed CoreXY, **$399** on ELEGOO's US store in our 23 December 2026 check. The enclosure blocks drafts, which helps first layers on ABS and ASA.

{{product: elegoo-centauri-carbon-2-combo}}

## Our verdict

A first layer that won't stick is almost always fixed by washing the plate, lowering the Z offset until the lines are slightly squished, using the filament's bed temperature and slowing the first layer. Use textured PEI for the easiest start. If you are fighting manual levelling on an older printer, a printer with automatic calibration like the **Bambu Lab A1** removes most of the trouble.

**Shopping for a printer?** See [the best Bambu Lab 3D printers](/en/best/best-bambu-lab-3d-printers/) or [Bambu Lab H2D vs H3C](/en/compare/bambu-lab-h2d-vs-bambu-lab-h3c/).

## FAQ

**Why won't my first layer stick to the bed?** The most common causes are a dirty plate, a nozzle that is too high, and a bed temperature that is too low for the filament.

**Should I use glue stick on PEI?** For PLA it's usually not needed. For PETG on smooth PEI, a thin layer acts as a release agent so the print doesn't tear the surface.

**What is the best first layer height?** About 0.2 to 0.3 mm; a slightly thicker first layer is more forgiving.

**How fast should the first layer print?** Around 20 to 30 mm/s.

**Does auto bed levelling fix adhesion?** It helps a lot, but you still need a clean plate and the right Z offset and temperature.

**Why does the first layer stick, then corners lift?** That is warping. See [how to fix 3D print warping](/en/blog/how-to-fix-3d-print-warping/).

## Sources

Printer specs from the brands' official US stores and our product data, checked on 24 December 2026; ELEGOO price from our 23 December 2026 check. Temperatures are typical ranges; always follow your filament maker's settings.
