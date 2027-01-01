---
title: How to laser cut a wooden box (finger joints, kerf and glue-up)
strapline: Generate the box, correct for kerf so the joints fit, cut it in the right order and assemble it square. A first project that teaches most of what laser cutting needs.
description: How to laser cut a wooden box with finger joints: generate the file, measure kerf, choose plywood, set cuts, assemble and engrave the lid.
date: 2026-12-24
topic: Laser engravers
cover: snapmaker-artisan-3-in-1
related: snapmaker-artisan-3-in-1, snapmaker-40w-laser-module, creality-falcon2-22w, xtool-m2, xtool-s1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these lasers hands-on. This guide uses official store prices and specs read on 24 December 2026.*

**To laser cut a wooden box**, you generate a finger-joint box file at the size you want, set the material thickness and kerf so the joints fit snugly, cut it from flat 3 mm plywood with a laser that cuts through in one or two passes, then glue the panels together and clamp them square. Engrave the lid before you cut it out, so the design lines up.

A finger-joint box is a classic first laser cutting project. It teaches you how thickness, kerf, power and speed work together, and the result makes a good gift: a keepsake box, a jewelry box, a tea box or a box for a small present.

> **Quick picks**
> - **3D printer, laser and CNC in one:** Snapmaker Artisan 3-in-1, from $2,199 (Artisan Premium) on Snapmaker's US store
> - **Upgrade for Snapmaker A350 or Artisan owners:** Snapmaker 40W Laser Module, $429
> - **Open-frame diode with strong cutting:** Creality Falcon2 22W, $549
> - **Enclosed craft machine:** xTool M2, from $499

## What you need

- A laser that can cut through 3 mm plywood (most 10W optical-power diode lasers and above can, in one or more passes)
- Flat 3 mm laser-grade plywood or MDF
- Box generator software (several free online tools make finger-joint boxes)
- Calipers to measure thickness and kerf
- Wood glue, a small brush and clamps or rubber bands
- Masking tape (optional, to reduce scorch marks)

Choose the wood carefully. Our [best wood for laser engraving and cutting](/en/blog/best-wood-for-laser-engraving-and-cutting/) guide explains why laser-grade plywood cuts more cleanly than hardware-store plywood with hidden glue pockets.

## Step 1: Measure the real thickness

A sheet sold as 3 mm is often 2.8 to 3.2 mm. Measure it in a few places with calipers and use the average. If the box file assumes 3 mm and your sheet is 3.2 mm, the fingers will stick out; if the sheet is thinner, the joints will be loose.

## Step 2: Measure kerf

Kerf is the width of material the laser burns away. For a diode laser on 3 mm plywood it is usually around 0.1 to 0.2 mm. Cut a 20 mm square, measure it with calipers and subtract the result from 20. That difference is your kerf. Enter it in the box generator so it makes each finger slightly wider and the joint fits snugly.

## Step 3: Generate the box file

In a box generator, enter:

| Setting | Example |
|---|---|
| Outer or inner size | 100 x 70 x 50 mm (inner) |
| Material thickness | Your measured value, e.g. 3.1 mm |
| Kerf | Your measured value, e.g. 0.15 mm |
| Finger width | About 2 to 3 times the thickness |
| Lid type | Flat, sliding or hinged |

Export an SVG and open it in your laser software. Check that the six panels are there and arranged to save material.

## Step 4: Add an engraving to the lid

Place your design on the lid panel in the laser software and set it as an engrave layer, with the panel outline as a cut layer. Engrave first, then cut. If you cut first, the panel can shift and the engraving lands off-center. Masking tape on the top surface reduces smoke stains around the engraving and the cut edges.

## Step 5: Set cut parameters with a test

Run a small test on a scrap of the same sheet. Cut a few small squares at different speeds and passes. You want the piece to drop out cleanly with little charring. Air assist helps a lot: it blows smoke and flames away so the cut is cleaner and deeper. See our [air assist explained](/en/blog/laser-air-assist-explained/) and [settings guide](/en/blog/laser-engraving-settings-guide/).

Typical starting points for 3 mm plywood:

- **10W optical diode:** about 3 to 6 mm/s, 100% power, 1 to 2 passes
- **20W to 22W diode:** about 6 to 12 mm/s, 100% power, 1 pass
- **40W diode:** about 10 to 20 mm/s, 100% power, 1 pass

These are rough starting values; follow your laser maker's material settings first.

## Step 6: Cut in the right order

Cut inner features (holes, slots, engraved areas) before outer outlines. If the outline is cut first, the panel can drop slightly or shift, and inner cuts go out of place. Most laser software lets you order layers so inner cuts run first.

## Step 7: Dry fit, then glue

Press the panels together without glue first. If the joints are too tight, sand the fingers lightly or reduce the kerf value next time. If they are loose, increase the kerf. Once it fits, brush a little wood glue into the joints, assemble the box and hold it with clamps or rubber bands. Check that it is square by measuring both diagonals; they should match. Wipe off squeeze-out with a damp cloth.

## Step 8: Finish the box

Sand the edges lightly to remove scorch marks. A coat of clear finish, oil or wax protects the wood and deepens the color of the engraving. Add small felt pads under the box and a magnet catch or hinge for the lid if you like.

## How long does it take?

A small 100 x 70 x 50 mm box in 3 mm plywood usually takes 10 to 30 minutes of laser time, depending on the laser's power, the number of passes and how much engraving you add to the lid. Assembly and glue take another 15 minutes, plus an hour or so for the glue to set before you sand and finish. Once your settings are dialed in, you can nest several boxes on one sheet and cut a batch at once, which is how many sellers make boxes for craft fairs.

## Lasers we would look at for box making

### Snapmaker Artisan 3-in-1

The Artisan combines a 3D printer, a laser and a CNC module. For box making, the CNC module can cut thicker wood than a diode laser, and the laser handles engraving and thin plywood. On 1 January 2027 Snapmaker's US store listed only the Artisan Premium, from $2,199. Read [is a 3-in-1 printer worth it](/en/blog/is-a-3-in-1-3d-printer-worth-it/) before you decide.

![Snapmaker Artisan 3-in-1 with laser module](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/Artisan-3-in-1-3D-Printer_1.jpg?v=1775138101)

{{product: snapmaker-artisan-3-in-1}}

### Snapmaker 40W Laser Module

If you already own a Snapmaker A350 or Artisan, the 40W laser module with air assist is the upgrade that makes cutting plywood fast. It was $429 on our check date.

![Snapmaker 40W laser module with air assist](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/Frame-913.jpg?v=1775137972)

{{product: snapmaker-40w-laser-module}}

### Creality Falcon2 22W

The Falcon2 22W is an open-frame diode laser with strong cutting power for its price, $549 on Creality Falcon's store on our check date. An open frame takes larger sheets, but you need eye protection and a fume solution.

![Creality Falcon2 22W diode laser](https://cdn.shopify.com/s/files/1/0799/8714/7049/files/Falcon2_22W_6.png?v=1774338272)

{{product: creality-falcon2-22w}}

### xTool M2

The xTool M2 is an enclosed craft machine for small boxes and crafts, from $499 on our check date. Its work area suits small boxes rather than large ones.

![xTool M2 enclosed laser cutter and engraver](https://cdn.shopify.com/s/files/1/0467/7985/9095/files/mk-m2_us_pc_10w-20wdanji_4582-263_9b492bef-5903-4722-b2d8-a36c8c99b45e.webp?v=1779863675&width=900)

{{product: xtool-m2}}

## Common problems

- **Fingers too tight:** kerf value too high or the sheet is thicker than you entered.
- **Fingers loose:** kerf value too low or the sheet is thinner.
- **Pieces don't drop out:** slow down, add a pass or check focus; plywood with glue voids may need an extra pass.
- **Heavy charring:** use air assist, masking tape and a faster speed with more passes.
- **Box not square:** check diagonals while the glue is wet.

## Box ideas to try next

- A sliding-lid pencil box
- A hinged keepsake box with a photo engraved on the lid (see our [photo engraving guide](/en/blog/how-to-laser-engrave-photos/))
- A tea box with dividers
- A Valentine's gift box with a heart cut-out lid
- A box with an acrylic window (see [how to laser cut acrylic](/en/blog/how-to-laser-cut-acrylic/))

**Choosing a laser?** Compare [xTool S1 vs xTool M2](/en/compare/xtool-s1-vs-xtool-m2/) or browse [the best portable laser engravers](/en/best/best-portable-laser-engravers/).

New to lasers? Read [how to set up a laser engraver safely](/en/blog/laser-engraver-safety-setup/) before your first job.

## FAQ

### What wood is best for a laser cut box?

Laser-grade 3 mm plywood (such as basswood or birch plywood) cuts cleanly and evenly. MDF also works but produces more smoke and dust.

### Can a diode laser cut 3 mm plywood?

Yes. Most diode lasers with 10W or more optical power cut 3 mm plywood in one or a few passes. Air assist helps.

### What is kerf in laser cutting?

The width of material the beam burns away. You add it to the box design so the finger joints fit tightly.

### How do I make finger joints fit tighter?

Increase the kerf value in the box generator, or check that the material thickness you entered matches the real sheet.

### Should I engrave before or after cutting?

Before. Engrave the lid while it is still part of the sheet, then cut it out, so the design stays centered.

## Sources

- <a href="/go/snapmaker-artisan-3-in-1" rel="sponsored nofollow noopener" target="_blank">Snapmaker Artisan 3-in-1 product page (Snapmaker US store)</a>
- <a href="/go/snapmaker-40w-laser-module" rel="sponsored nofollow noopener" target="_blank">Snapmaker 40W Laser Module product page (Snapmaker US store)</a>
- <a href="/go/creality-falcon2-22w" rel="sponsored nofollow noopener" target="_blank">Creality Falcon2 22W product page (Creality Falcon store)</a>
- <a href="/go/xtool-m2" rel="sponsored nofollow noopener" target="_blank">xTool M2 product page (xTool store)</a>
