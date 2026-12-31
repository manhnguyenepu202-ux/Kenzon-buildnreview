---
title: How to 3D scan shiny, black and transparent objects (2026 guide)
strapline: Chrome, black plastic and glass are the three surfaces that make 3D scanners fail. Here is why, which scanner types cope best, how to use scanning spray safely, and the settings that save a scan.
description: How to 3D scan shiny, black and transparent objects: why they fail, blue laser vs structured light, scanning spray and alternatives, exposure settings, markers and the scanners that handle metal parts with little or no spray.
date: 2026-12-31
topic: How-to
cover: revopoint-metroy-pro
related: revopoint-metroy-pro, einstar-rockit, einstar-2, revopoint-pop-4
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these scanners hands-on. The method below is general guidance for handheld 3D scanners; each maker's manual comes first. Scanner prices come from the brands' official US stores, checked on 29 December 2026.*

Shiny metal, glossy black plastic and clear glass are the objects that make a new scanner owner think the device is broken. The scan stays patchy, tracking is lost, or the mesh is full of holes. The good news: almost every hard surface can be scanned with the right light, the right settings and, when needed, a thin temporary coating.

> **Key takeaways**
> - **Shiny** surfaces reflect the scanner's light away from the camera; **black** ones absorb it; **transparent** ones let it pass through. Each needs a slightly different fix.
> - **Blue laser** scanners handle reflective and dark parts far better than infrared or white-light scanners. The [Revopoint MetroY Pro](/en/review/revopoint-metroy-pro/) scanned shiny steel brackets without spray in published tests.
> - **Scanning spray** (a thin white powder coating that disappears or wipes off) is still the most reliable fix for mirror finishes, velvet black and glass.
> - Lower the **exposure** for shiny parts, raise it for dark ones, and add **marker dots** when the shape has few features.

## Why these surfaces fail

A 3D scanner projects light onto the object and reads how that pattern bends across the surface. It needs the light to bounce back evenly to its cameras.

| Surface | What happens to the light | Typical symptom |
|---|---|---|
| Chrome, polished steel, glossy paint | Bounces away like a mirror, or glares straight back | Holes, spiky noise, false "ghost" surfaces |
| Matte or glossy black | Absorbed, so little returns | Missing patches, slow capture, lost tracking |
| Glass, clear acrylic, water | Passes through or refracts | Nothing captured, or the background shows through |
| Shiny black (car trim, phone cases) | Both problems at once | The hardest case |

## Choose a scanner that copes

The light source matters more than the price tag:

- **Blue laser lines** are bright and narrow, so they cope best with reflective and dark surfaces. Mechanical parts and metal are where they shine.
- **Infrared structured light** is fast and comfortable for people and large objects, but struggles with black and shiny parts.
- **White or blue structured light** gives fine detail on small matte objects, but usually needs spray on shiny ones.

| Scanner | Light source | Price (29 Dec 2026) | Shiny/dark note from our product data |
|---|---|---|---|
| [Revopoint MetroY Pro](/en/review/revopoint-metroy-pro/) | Blue laser + full-field blue light | $1,425 | Scanned shiny steel brackets without spray; likes markers |
| [EINSTAR Rockit](/en/review/einstar-rockit/) | Blue laser + infrared | $1,519 | Mirror-polished and velvet-black surfaces still need spray |
| [EINSTAR 2](/en/review/einstar-2/) | Blue laser + infrared | $899 | Copes with dark and shiny parts better than most budget scanners |
| [Revopoint POP 4](/en/review/revopoint-pop-4/) | Blue laser + infrared | $755 | Dark or shiny surfaces can still need spray |
| [3DMakerpro Seal Lite](/en/review/3dmakerpro-seal-lite/) | Blue structured light | $215 | Dark, shiny or intricate parts may need spray |

No scanner handles every surface without help. A blue-laser scanner reduces how often you need spray; it doesn't end it. Our [guide to choosing a 3D scanner](/en/blog/how-to-choose-a-3d-scanner/) covers the other trade-offs, such as accuracy and computer requirements.

## What you need

- A scanner, ideally with a blue-laser mode for metal parts
- **Scanning spray** made for 3D scanning (many brands sell self-vanishing sprays that evaporate within hours) or a removable developer spray
- **Marker dots** (reflective targets) for flat or featureless parts
- A **turntable** for small parts
- Even, diffused light, with no direct sun or spotlights on the object
- Gloves and a mask if you use any spray, and good ventilation

## Step 1: Try without spray first

Clean the part, put it on a matte, light-colored surface and do a short test scan. Many dark plastics and satin metals scan fine once the settings are right, and avoiding spray saves cleanup.

## Step 2: Set exposure for the surface

- **Shiny parts:** lower the exposure or brightness until the glare spots on the preview shrink. Too bright and the camera sees white blobs.
- **Dark parts:** raise the exposure or gain until the surface shows up evenly in the preview. Some software has an auto mode for dark objects; try it.
- **Shiny black parts:** start in the middle and adjust while watching the live preview.

Switch to the scanner's **blue laser mode** for metal if it has one. Our [EINSTAR 2 vs Revopoint POP 4](/en/blog/revopoint-pop-4-vs-einstar-2/) comparison explains how the two hybrid scanners split their modes.

## Step 3: Change the angle

Reflections depend on angle. Tilt the scanner 10 to 30 degrees away from straight on, so the glare bounces away from the cameras. Scan in slow, overlapping passes, and turn the object rather than chasing it around with your hand where possible.

## Step 4: Add markers if tracking drops

Smooth, symmetrical or featureless parts lose tracking even when the surface itself is captured. Stick marker dots on the part or the turntable in an irregular pattern, at least a few in every view. Remove them before printing, or fill the small dots in software.

## Step 5: Use scanning spray when you must

When a surface still won't capture, coat it:

1. Test a hidden spot first, especially on painted or valuable items.
2. Spray from the distance on the can in **thin, even passes**. You want a light matte haze, not a thick white layer; thick coats add thickness to the scan and blur fine detail.
3. Let it dry, then scan quickly if you used a self-vanishing spray, because it starts to disappear.
4. Clean the part afterwards as the spray maker says.

Do not use spray on items that must not be marked, such as antiques or someone else's property, without permission. For glass and water, spray (or a removable matte coating) is usually the only practical option.

## Step 6: Process the scan carefully

Shiny-surface scans often contain floating noise. In the scanner software:

- Delete isolated points and "ghost" surfaces before merging.
- Use hole filling sparingly on flat areas; let CAD handle large missing faces on mechanical parts.
- For reverse engineering, export the mesh and rebuild clean surfaces in CAD rather than printing the raw scan.

Our [scan-and-print workflow](/en/blog/how-to-3d-scan-and-print-an-object/) covers turning the mesh into a printable file.

## Common problems and fixes

| Problem | Likely cause | Fix |
|---|---|---|
| Spiky noise on chrome | Glare | Lower exposure, change the angle, then spray |
| Black part barely appears | Too little light returns | Raise exposure, use blue laser mode, then spray |
| Tracking keeps getting lost | Smooth, featureless shape | Add markers or scan on a marked turntable |
| Scan looks thicker than the part | Spray coat too heavy | Use thinner passes |
| Glass shows the background | Light passes through | Coat it; scanning bare glass rarely works |

## Scanners worth a look for metal and dark parts

### Revopoint MetroY Pro

The best pick in our data for shiny metal parts: blue laser lines plus full-field blue light, an auto turntable and 0.02 mm stated accuracy. It needs a strong PC (32 GB RAM and an RTX 3060 minimum on Windows).

{{product: revopoint-metroy-pro}}

### EINSTAR Rockit

A wireless blue-laser and infrared scanner aimed at mechanical parts and car parts. Plan on spray for mirror finishes.

{{product: einstar-rockit}}

### EINSTAR 2

The value pick: blue laser lines plus infrared under $900, and better than most budget scanners on dark and shiny parts.

{{product: einstar-2}}

### Revopoint POP 4

A versatile blue-laser and infrared scanner that also works wirelessly; dark or shiny parts can still need spray.

{{product: revopoint-pop-4}}

**Shopping for a scanner?** Start with [the best 3D scanners](/en/best/best-3d-scanners/), see [the best 3D scanners for small parts](/en/best/best-3d-scanners-for-small-parts/), or read how to [3D scan a person](/en/blog/how-to-3d-scan-a-person/).

## FAQ

**Can you 3D scan shiny metal without spray?**
Sometimes. Blue-laser scanners such as the Revopoint MetroY Pro have scanned shiny steel parts without spray in published tests. Mirror-polished chrome usually still needs a thin coating.

**Why won't my scanner pick up black objects?**
Black surfaces absorb most of the light the scanner projects. Raise the exposure, use a blue laser mode if you have one, and use scanning spray as a last resort.

**Can you 3D scan glass?**
Not reliably without a coating, because light passes through it. Spray the glass with a removable matte scanning spray, then clean it afterwards.

**Does scanning spray damage objects?**
Sprays made for scanning are designed to wipe off or evaporate, but test a hidden area first, especially on paint, leather or valuable items.

**Which 3D scanner is best for shiny parts?**
A blue-laser scanner. In our product data, the Revopoint MetroY Pro is the strongest for metal parts, and the EINSTAR 2 is the value choice.
