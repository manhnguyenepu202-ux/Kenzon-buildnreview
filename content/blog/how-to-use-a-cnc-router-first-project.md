---
title: How to use a CNC router: your first project, step by step (2026)
strapline: From design to finished sign: CAD, CAM, bits, workholding, zeroing, feeds and speeds, and the safety habits that keep a first carve from going wrong.
description: How to use a desktop CNC router for your first project: design a sign, set up CAM toolpaths, choose a bit, clamp the stock, set zero, pick feeds and speeds, run the job safely and finish the piece.
date: 2026-12-23
topic: How-to
cover: snapmaker-artisan-3-in-1
related: snapmaker-artisan-3-in-1, snapmaker-200w-cnc-module, genmitsu-cubiko, genmitsu-4040-pro-max
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these machines hands-on. Prices come from the brands' official US stores as listed in our product pages on 23 December 2026.*

A CNC router carves wood, plastic and soft metals by moving a spinning cutting bit along a path that a computer calculates. The machine itself is the easy part. What new owners find hard is the chain of steps between an idea and a finished piece: drawing the design, turning it into toolpaths, clamping the material, telling the machine where "zero" is, and choosing how fast to cut.

This guide walks through all of it with one simple first project: a carved wooden name sign. By the end you will have used every step you need for nearly any 2D or 2.5D CNC job.

> **Key takeaways**
> - The workflow is always **design (CAD) → toolpaths (CAM) → machine setup → cut → finish**.
> - For a first project, use **soft, flat wood**, a **1/8 in or 1/4 in flat end mill** and a **V-bit** for lettering.
> - **Workholding** and **setting zero** cause more failed first carves than anything else.
> - Start with **conservative feeds and speeds**: shallow passes, moderate feed, and listen to the cut.
> - Wear **eye and hearing protection**, collect dust, and never leave a running job alone.

## What you need for a first project

| Item | Why | Notes |
|---|---|---|
| Desktop CNC router | Moves the bit along the toolpath | Machines like the Genmitsu Cubiko or a Snapmaker with the 200W CNC module |
| Design (CAD) software | Draws the shapes and text | Many beginners use Easel, Carbide Create or Fusion; Snapmaker uses Luban |
| CAM software | Turns shapes into toolpaths and G-code | Often built into the same app |
| Bits | Cut the material | A 1/8 in flat end mill and a 60° or 90° V-bit |
| Stock | The material you carve | A flat piece of pine, poplar or MDF to start |
| Clamps or tape and glue | Hold the stock still | Included clamps, or painter's tape with CA glue |
| Safety gear | Eyes, ears, lungs | Safety glasses, ear protection, dust mask, dust collection |

## Step 1: design the sign (CAD)

Keep the first design simple: a rectangle around 200 × 100 mm with a name or short word in a bold, simple font.

1. Create a new project and set the **material size and thickness**. Measure your board with calipers; small differences matter.
2. Add text. Use a font with thick strokes; thin script fonts are hard to carve cleanly with a small bit.
3. Add a border or a rounded rectangle that you'll cut out at the end.
4. Save the file.

Most beginner software combines design and toolpaths, which keeps the first project easy. When you outgrow it, CAD/CAM tools such as Fusion add 3D carving and more control.

## Step 2: create toolpaths (CAM)

Toolpaths tell the machine where to move, how deep to go and which bit to use. A sign usually needs two or three:

1. **V-carve the lettering.** A V-bit cuts deeper where letters are wider, giving a crisp, carved look with sharp corners. Choose the V-bit and its angle in the software.
2. **Pocket (optional).** If you want a recessed background area, use a flat end mill to clear it to a set depth.
3. **Profile cut-out.** Cut around the outside of the sign with a flat end mill, on the **outside** of the line, in several depth passes. Add **tabs**: small bridges that hold the piece to the board on the last pass so it doesn't break free and get damaged.

For each toolpath, the software asks for:

- **Depth per pass** (also called depth of cut). For a first job in soft wood with a 1/8 in bit, start at around 1 mm or less.
- **Feed rate** (how fast the bit moves) and **plunge rate** (how fast it goes down).
- **Spindle speed** (RPM).

Many apps include bit libraries with starting values for each material. Use them; they are designed to be safe.

Run the software's **preview or simulation**. Check that every toolpath cuts where you expect, that the cut-out stays on the outside of the line, and that the total depth doesn't exceed the stock thickness. Then export the G-code.

## Step 3: hold the material down

If the board moves even slightly during a cut, the job is ruined and the bit can break. Good workholding options:

- **Clamps** at the edges, kept well away from any toolpath. Check the clamp height so the spindle and collet nut can't hit them.
- **Painter's tape and CA glue:** put tape on the bed and on the back of the board, glue the two taped faces together. It holds flat stock firmly and leaves the top completely clear.
- **A spoilboard:** a sacrificial MDF board on top of the machine bed, so cut-through passes go into it rather than the machine.

Flatness matters too. If your board is warped, the carve depth will vary across the sign.

## Step 4: install the bit and set zero

1. **Install the bit** in the collet. Insert it so enough of the shank is held, tighten firmly with two wrenches, and make sure the collet nut is clean.
2. **Set X and Y zero.** Most designs use the bottom-left corner or the centre of the stock as zero. Jog the machine until the bit is exactly over that point, then set X and Y to zero in the control software.
3. **Set Z zero.** Lower the bit until it just touches the top of the stock. The paper method works: slide a sheet of paper under the bit and lower it until the paper just drags, then set Z to zero. A touch probe, if your machine has one, makes this faster and more precise.

Wrong zero is the most common first-project mistake: a carve that starts in mid-air, or one that cuts far too deep. Double-check that the zero point in the software matches the one you set on the machine.

**When you change bits** between toolpaths (V-bit for letters, end mill for the cut-out), you must reset Z zero after each change, because each bit sits at a different length in the collet. X and Y stay the same.

## Step 5: run the job safely

1. Put on safety glasses and ear protection. Start dust collection.
2. Do an **air cut** first if you are unsure: raise Z zero 10 mm above the stock and run the job. The machine traces the path in the air, so you can see it stays inside the board and clear of clamps.
3. Reset Z, start the real job and **stay with the machine**. Keep a hand near the stop button for the first minutes.
4. **Listen.** A steady hum is good. Screaming means the bit is rubbing (feed too slow or RPM too high); a deep chattering or the machine straining means it is cutting too deep or too fast. Stop and adjust.
5. Clear chips if they pile up; they can cause the bit to recut and overheat.

## Feeds and speeds: a starting point

Feeds and speeds balance how big each chip is (chip load) against bit size, spindle speed and machine stiffness. Desktop machines are lighter than industrial routers, so they need lighter cuts. As general guidance for a first project in softwood:

- **Shallow passes:** around 1 mm per pass with a 1/8 in bit; a little more with a 1/4 in bit.
- **Moderate feed:** follow your software's material library for your machine.
- **Make small chips, not dust.** Fine powder means the bit is rubbing. Raise the feed or lower RPM.
- **Change one thing at a time** and note the results.

Hard materials like hardwood and acrylic need slower, shallower passes. Snapmaker notes this for its 200W module: hard materials still need slow, shallow passes.

## Step 6: finish the sign

1. Cut through the tabs with a flush saw or utility knife and sand the edges flush.
2. Sand the face lightly with 180 to 220 grit. Remove fuzz from carved letters with a stiff brush.
3. Paint the letters: a common trick is to seal the wood, paint inside the carved areas, then sand the surface back so only the letters keep the paint.
4. Finish with oil, wax or a clear coat.

## Choosing a desktop CNC for projects like this

{{product: genmitsu-cubiko}}

The Genmitsu Cubiko ($499) is a compact desktop CNC aimed at beginners, a straightforward way to learn the design, toolpath and zeroing steps above.

{{product: genmitsu-4040-pro-max}}

The 4040 Pro Max ($949) offers a larger work area for bigger signs and furniture parts, with a more rigid frame for deeper cuts.

{{product: snapmaker-artisan-3-in-1}}

The Snapmaker Artisan ($1,799) combines a 200W CNC, a 40W laser and dual-extrusion 3D printing in a 400 mm enclosed machine. The enclosure helps contain chips and noise.

{{product: snapmaker-200w-cnc-module}}

If you already own a Snapmaker 2.0 or Artisan, the 200W module (from $159) adds an 18,000 RPM spindle with an ER11 collet that takes over 100 standard bits.

Not sure whether you need a CNC or a laser? Our [CNC router vs laser engraver guide](/en/blog/cnc-router-vs-laser-engraver/) compares them, and our [best desktop CNC routers for beginners](/en/blog/best-desktop-cnc-routers-for-beginners/) ranks the options.

## Common first-project mistakes

- **Zero set on the wrong corner** compared with the design file.
- **Forgetting to re-zero Z** after changing bits.
- **Clamps in the toolpath.** Check with an air cut.
- **Cutting too deep per pass,** which snaps small bits.
- **No tabs on the cut-out,** so the piece breaks free and gets chewed.
- **Ignoring dust.** Fine wood dust is a health hazard; collect it at the source.

**Picking a desktop CNC?** See how two popular machines compare in [Genmitsu 4040 PRO MAX vs PROVerXL 4030 V2](/en/compare/genmitsu-4040-pro-max-vs-genmitsu-proverxl-4030-v2/).

## FAQ

**Is a CNC router hard to learn?**
The basic workflow takes an afternoon to learn with beginner software. Feeds, speeds and workholding take practice. A simple sign project teaches every step.

**What is the best first CNC project?**
A carved name sign or coaster in soft wood: one V-carve toolpath and one cut-out.

**What bits should a beginner buy?**
A 1/8 in and a 1/4 in flat end mill, plus a 60° or 90° V-bit. Add a ball nose bit later for 3D carving.

**What wood is best for a first carve?**
Flat, soft and inexpensive wood such as poplar, pine or MDF. Avoid very hard or knotty boards at first.

**Do I need dust collection?**
Yes. A shop vacuum with a dust shoe is the minimum. Wear a dust mask too.
