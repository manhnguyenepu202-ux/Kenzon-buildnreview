---
title: How to 3D print a lithophane (photo light panel) step by step
strapline: Pick the right photo, convert it, set the slicer and light it from behind. A lithophane is one of the best first gifts to print on any FDM printer.
description: How to 3D print a lithophane: choose and edit the photo, convert it to a model, slice with 100% infill in white PLA, print upright and light it. Printers priced 24 December 2026.
date: 2026-12-24
topic: 3D printers
cover: snapmaker-u1
related: snapmaker-u1, bambu-lab-a1-mini, bambu-lab-a1, elegoo-centauri-carbon-2-combo
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. Bambu Lab links are plain links with no commission. We haven't tested these printers hands-on. This guide uses official store prices and specs read on 24 December 2026.*

**To 3D print a lithophane**, you choose a photo with good contrast, convert it into a 3D model whose thickness changes with brightness, print it in white PLA at 100% infill with fine layers, and light it from behind. Thin areas let light through and read as bright; thick areas block light and read as dark. When you hold it up to a lamp, the photo appears.

Lithophanes are one of the most popular things people print as gifts, and they suit Valentine's Day, anniversaries and birthdays. Almost any FDM printer can make one. What matters most is the slicer settings and the photo, not an expensive machine.

> **Quick picks**
> - **Multicolor printing too:** Snapmaker U1, $699 on Snapmaker's US store (was $999)
> - **Cheapest good printer:** Bambu Lab A1 mini, $199
> - **Bigger lithophanes and lamps:** Bambu Lab A1, $259
> - **Enclosed, for PETG and ABS lamps:** ELEGOO Centauri Carbon 2 Combo

## What is a lithophane?

A lithophane is a thin panel whose thickness varies across its surface. Lit from behind, thin spots glow and thick spots stay dark, so the panel shows a grayscale image. The technique started with porcelain in the 1800s. A 3D printer makes it easy, because a slicer can turn any photo into a height map. You can print flat panels, curved panels, cylinders for lamps, boxes and even moon lamps.

## What you need

- An FDM 3D printer with a 0.4 mm nozzle
- White PLA (pure white, not translucent or glossy silk)
- A photo with clear faces and good contrast
- A free lithophane generator or a slicer with a built-in lithophane tool
- A light source: an LED tea light, a strip, a picture-frame stand with LEDs or a lamp kit

## Step 1: Choose and prepare the photo

The photo decides most of the result.

- **Pick a photo with strong contrast.** Faces against a plain background work best. Busy backgrounds turn into noise.
- **Crop tight.** Lithophanes are small, so crop to the faces or the main subject.
- **Convert to black and white** and raise the contrast a little. Brighten very dark areas, because the thickest part of the panel blocks almost all light.
- **Check the resolution.** A photo around 1,000 pixels wide is plenty for a 100 mm panel.

## Step 2: Convert the photo to a 3D model

There are two easy ways.

1. **Online lithophane generators** take a photo and export an STL. You choose the shape (flat, curved, cylinder, heart), the size and the thickness.
2. **Slicer tools.** Some slicers can import an image and create a height map directly. This saves a step but gives fewer shape options.

Typical starting values:

| Setting | Starting value | Why |
|---|---|---|
| Maximum thickness | 3 mm | Dark areas |
| Minimum thickness | 0.6 to 0.8 mm | Bright areas, still strong |
| Width | 100 to 150 mm | Good detail for the time |
| Border | 2 to 3 mm | Strength and a clean edge |
| Image | Positive (inverted for lithophane) | Thick means dark |

A curved panel stands on its own and hides small flaws better than a flat one, so it is a good first shape.

## Step 3: Slice for quality, not speed

Lithophanes are all about thickness, so the slicer must fill every part solidly.

- **Infill: 100%.** Any gaps show up as patterns when lit.
- **Layer height: 0.1 to 0.12 mm.** Finer layers give smoother gradients.
- **Speed: slow.** Around half your normal speed for the outer walls.
- **Walls:** enough perimeters to fill thin areas (many slicers handle this when infill is 100%).
- **Orientation: upright.** Print the panel standing vertically so detail is in the layers and not in the bed surface. Add a brim for stability.
- **Material: white PLA.** Colors and silk filaments distort the image.

![Snapmaker U1 toolchanger 3D printer](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/SnapmakerU13DPrinter_2.webp?v=1784886329)

## Step 4: Print and light it

Start the print and watch the first few layers; a lithophane standing upright needs a good brim and a clean bed. Most 100 mm panels take two to five hours at fine settings. When it is done, hold it up to a window or a lamp. Do not judge it on the bed: a lithophane looks like a random texture until light comes through it.

For display, use warm white LEDs. Cool white light makes skin tones look gray. Leave a small gap between the light and the panel so the glow spreads evenly.

## Which printer for lithophanes?

Any well-tuned FDM printer can print lithophanes. What helps is a printer that holds dimensions well at low speed and does not leave wall artifacts. If you are choosing a printer for gifts like this, these are the options we would look at.

### Snapmaker U1

The Snapmaker U1 is a four-toolhead toolchanger. For lithophanes that matters when you want to go beyond plain white: a colored frame, a name plate or a multi-color lithophane where colors sit in separate layers. It was $699 on Snapmaker's US store on 24 December, down from $999. See our [Snapmaker U1 multicolor guide](/en/blog/how-to-print-multicolor-on-snapmaker-u1/).

{{product: snapmaker-u1}}

### Bambu Lab A1 mini

The A1 mini is a small, low-cost printer with an 180 mm bed that fits most lithophane panels. It was $199 on Bambu Lab's store on our check date. The bed is too small for large lamps.

{{product: bambu-lab-a1-mini}}

### Bambu Lab A1

The A1 is the full-size version with a 256 mm bed, better for cylinder lamps and bigger panels, $259 on our check date.

{{product: bambu-lab-a1}}

### ELEGOO Centauri Carbon 2 Combo

An enclosed printer helps if you want to print lamp parts in PETG or ABS, which handle a warm bulb better than PLA. The ELEGOO Centauri Carbon 2 Combo is an enclosed CoreXY printer with a multi-color unit.

{{product: elegoo-centauri-carbon-2-combo}}

## How long does a lithophane take to print?

Print time depends on size, layer height and speed. As a rough guide, a 100 mm flat or curved panel at 0.12 mm layers takes two to four hours on a modern printer, and a 150 mm panel can take six or more. A cylinder lamp with four photos can run overnight. Fine layers are what make the gradient smooth, so resist the urge to speed it up with thicker layers. If you are making several gifts, print one test panel first, check it against a light, then adjust contrast and thickness before running the rest.

## Lighting tips for display

Use a warm white LED around 2,700 to 3,000 K. Keep the light 2 to 5 cm behind the panel so the glow spreads evenly instead of showing a bright spot. Battery tea lights are fine for small panels; USB LED strips suit lamps and boxes. Avoid incandescent bulbs close to PLA, because PLA softens with heat.

## Common lithophane problems and fixes

- **Lines or banding across the image:** slow down, use 100% infill and check for Z wobble.
- **Image too dark:** reduce the maximum thickness to 2.5 mm or brighten the photo.
- **Image washed out:** increase contrast or the maximum thickness.
- **Panel snaps:** raise the minimum thickness to 0.8 mm and add a border.
- **Fuzzy detail:** use a 0.1 mm layer height and print upright.
- **Strings between features:** see our [stringing fix guide](/en/blog/how-to-fix-3d-print-stringing/) and dry your filament with our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/).

## Gift ideas with lithophanes

- A curved photo panel with an LED tea light behind it
- A cylinder lamp with four photos around the outside
- A heart-shaped lithophane for Valentine's Day
- A night light for a child's room with a family photo
- A lithophane box: four panels and a lid, lit from inside

More ideas are in our [Valentine's Day 3D print and laser gift ideas](/en/blog/valentines-day-3d-print-and-laser-gift-ideas/) and [3D printer gift guide](/en/blog/3d-printer-gift-guide/).

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### What filament is best for lithophanes?

Plain white PLA. It diffuses light evenly and shows the most detail. Avoid translucent, silk and colored filaments for your first lithophane.

### What infill should a lithophane use?

100%. Any infill pattern shows through as lines when the panel is lit.

### Should I print a lithophane flat or upright?

Upright, with a brim. Printing vertically puts the detail in the layer direction and gives smoother gradients.

### How thick should a lithophane be?

A common starting point is 3 mm at the thickest and 0.6 to 0.8 mm at the thinnest, with a 2 to 3 mm border.

### Can a resin printer make lithophanes?

Yes, and very fine ones, but most people print them in PLA on an FDM printer because it is cheaper for larger panels and the material is easier to handle.

## Sources

- <a href="/go/snapmaker-u1" rel="sponsored nofollow noopener" target="_blank">Snapmaker U1 product page (Snapmaker US store)</a>
- <a href="/go/bambu-lab-a1-mini" rel="nofollow noopener" target="_blank">Bambu Lab A1 mini product page (Bambu Lab store)</a>
- <a href="/go/bambu-lab-a1" rel="nofollow noopener" target="_blank">Bambu Lab A1 product page (Bambu Lab store)</a>
- <a href="/go/elegoo-centauri-carbon-2-combo" rel="sponsored nofollow noopener" target="_blank">ELEGOO Centauri Carbon 2 Combo product page (ELEGOO store)</a>
