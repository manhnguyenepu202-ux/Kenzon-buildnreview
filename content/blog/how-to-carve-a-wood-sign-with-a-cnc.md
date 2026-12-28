---
title: How to carve a wood sign with a CNC router: design, bits, feeds and finishing (2026)
strapline: A step-by-step guide to your first carved wood sign, from choosing the board and bit to V-carving letters and painting them clean.
description: How to carve a wood sign with a CNC router step by step: picking the wood, V-bit and end mill, designing the lettering, setting depth and feeds, carving, painting and finishing, with Snapmaker and Genmitsu machine options.
date: 2026-12-23
topic: How-to
cover: snapmaker-200w-cnc-module
related: snapmaker-200w-cnc-module, snapmaker-artisan-3-in-1, genmitsu-cubiko, genmitsu-4040-pro-max
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these machines hands-on. Specs and prices come from the brands' official US stores, checked on 23 December 2026.*

**How do you carve a wood sign with a CNC router?** Choose a flat, stable board such as poplar, maple or MDF, and design the sign in your CAM software with bold lettering at least about 1 inch tall. Clamp the board flat, zero the machine on the top surface, then **V-carve** the letters with a 60° or 90° V-bit, or **pocket** them about 1/8 inch deep with a 1/8 inch end mill. Run a test cut on scrap first, carve the sign, then fill the letters with paint, sand the surface back and seal the wood.

> **Quick answer**
> - **Best first sign:** V-carved name sign in poplar or maple, 6 × 12 inches or smaller
> - **Bits:** 60° or 90° V-bit for lettering, 1/8 inch flat end mill for pockets and cutouts, 1/4 inch for clearing larger areas
> - **Depth:** about 1/8 inch for pocketed letters; let the software set V-carve depth from the letter width
> - **Finish:** seal, paint the letters, then sand the face back for crisp edges
> - **Machines:** [Snapmaker 200W CNC Module](/en/review/snapmaker-200w-cnc-module/) for Snapmaker owners, [Genmitsu Cubiko](/en/review/genmitsu-cubiko/) as a compact enclosed CNC, [Genmitsu 4040-PRO MAX](/en/review/genmitsu-4040-pro-max/) for bigger signs

A carved sign is the classic first real CNC project. It uses the skills that every later project needs: setting up a board, choosing a bit, turning a design into toolpaths and finishing the result. It is also forgiving. A sign does not need to fit anything, so small errors in size or depth rarely ruin it. If you have never run a CNC before, read [how to use a CNC router for your first project](/en/blog/how-to-use-a-cnc-router-first-project/) first, then come back here.

## What you need

- A CNC router or a 3-in-1 machine with a CNC module
- A flat board: poplar, maple, cherry, walnut or MDF, about 1/2 to 3/4 inch thick
- A 60° or 90° V-bit and a 1/8 inch flat end mill
- Clamps or double-sided tape to hold the board flat
- CAM software that supports V-carving (Snapmaker Luban for Snapmaker machines, or Carveco, Vectric or Easel for others)
- Acrylic paint or wood stain, a fine brush, sanding sponges and a clear finish
- Safety glasses, hearing protection and a dust mask or dust extraction

## Step 1: choose the right wood

The wood decides how clean your letters look. **Hard maple** and **cherry** carve crisp edges and take paint well. **Poplar** is cheap, carves easily and suits painted signs. **Walnut** looks great natural but hides dark paint. Pine is soft and cheap, but its grain tears out and the resin in the knots gums up bits, so it is harder to get clean letters. **MDF** carves smoothly with no grain at all, which makes it ideal for practice and for painted signs, but it needs sealing because its edges soak up paint and water.

Pick a board that is flat and dry. A board that rocks on the bed will carve deeper on one side than the other. If your board is slightly cupped, put the hollow side down and clamp near the middle as well as the edges.

## Step 2: design the sign

Keep the first design simple: a name or a short word, a border, and maybe one simple icon. Bold serif or slab fonts carve best. Thin script fonts look elegant on screen but their narrow strokes become shallow, broken V-carves in wood.

Good rules for a first sign:

- **Letter height:** at least about 1 inch for V-carving, more for thin fonts.
- **Stroke width:** keep strokes wider than your end mill if you plan to pocket.
- **Margins:** leave at least 1/2 inch between the text and the edge for clamps.
- **Border:** a simple rectangle or rounded rectangle carved with the V-bit frames the sign nicely.

Make the design the same size as the board, then place it in your CAM software with the origin at a corner or the center that you can find easily on the real board.

## Step 3: choose V-carve or pocket

**V-carving** uses a V-bit that cuts deeper where a letter is wide and shallower where it is narrow, giving sharp corners and a hand-carved look. It is the best choice for most lettering. **Pocketing** cuts every letter to the same flat depth with an end mill. It suits block letters and inlays, and it is easier to paint evenly.

Many signs combine both: pocket a large background area with a 1/4 inch end mill, then V-carve the details. Your software handles this by letting you pick a clearing tool for the wide areas and the V-bit for the edges.

## Step 4: set the depth and feeds

Start conservative. Most hobby CNCs are less rigid than industrial machines, so the safe numbers are lower than those you will see online for big machines.

| Setting | Starting point for hardwood | Notes |
| --- | --- | --- |
| V-bit depth per pass | About 1/16 inch | Let the software stop at the full V depth |
| End mill depth per pass | About 1/32 to 1/16 inch for 1/8 inch bit | Shallower in hard maple |
| Pocket depth | About 1/8 inch | Deep enough to hold paint |
| Feed rate | Start from your machine maker's preset | Increase in small steps after a test |
| Stepover (end mill) | About 40% of bit diameter | Smaller stepover gives a smoother floor |

The exact speeds and feeds depend on your spindle and machine. Snapmaker Luban and Genmitsu's own guides include presets for common materials; use them as your starting point.

## Step 5: run a test on scrap

Carve one letter, or the whole sign at a smaller size, on a scrap of the same wood. Check three things: the letters are clean with no fuzzy edges, the depth is what you expected, and the bit is not burning the wood. Burn marks usually mean the feed is too slow for the spindle speed; fuzzy edges usually mean a dull bit or a feed that is too fast for that wood.

## Step 6: clamp, zero and carve

1. Clamp the board firmly without letting the clamps sit in the toolpath.
2. Fit the V-bit and zero X and Y at the origin you chose in the software.
3. Zero Z on the top surface of the board, using a sheet of paper or a touch probe.
4. Run the toolpath in the air above the board, or use a simulation, to check it stays inside the board.
5. Start the carve and stay with the machine. Pause if the bit starts to chatter or burn.
6. Change to the end mill for any pocket or cutout job, and re-zero Z on the same surface.

Vacuum the dust between bits so you can see the work and so chips do not get pushed into the letters.

## Step 7: paint and finish

The cleanest way to paint carved letters is to **seal first, paint second, sand last**:

1. Brush on a coat of clear sealer or shellac over the whole face and let it dry. This stops paint bleeding into the grain.
2. Fill the letters with acrylic paint, letting it spill onto the surface around them.
3. When the paint is fully dry, sand the face flat with 180 then 220 grit on a sanding block. The paint comes off the surface and stays in the letters.
4. Finish with a clear coat: oil for an indoor natural look, spar urethane for an outdoor sign.

Masking film or a coat of shellac on the board before carving is another way to keep paint off the surface, especially on soft wood.

## Common problems and fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Letters deeper on one side | Board not flat or bed not level | Clamp flat, surface the spoilboard |
| Fuzzy edges | Dull bit or soft wood | Sharp bit, harder wood, finishing pass |
| Burn marks | Feed too slow for the spindle speed | Raise feed or lower spindle speed |
| Paint bleeding into grain | Unsealed wood | Seal before painting |
| Thin parts of letters broken | Font too thin | Use bolder font or bigger letters |

## Which CNC should you use for wood signs?

A sign mostly asks for a flat work area large enough for your board and a spindle that can carve hardwood cleanly. Speed and heavy aluminum cutting matter less.

### Snapmaker 200W CNC Module

If you already own a Snapmaker 2.0 or Artisan, the 200W CNC Module is the obvious route. Snapmaker lists it at **$159 to $179** depending on the bundle on its US store, and it fits the modular machines you already have, so you can switch between printing, laser engraving and carving.

{{product: snapmaker-200w-cnc-module}}

### Snapmaker Artisan 3-in-1

The Artisan combines a 3D printer, a laser and a CNC in one enclosed machine, from **$1,799** on Snapmaker's US store. For sign makers it means you can V-carve a sign, then laser-engrave fine details or a logo on the same board without moving it to another machine.

{{product: snapmaker-artisan-3-in-1}}

### Genmitsu Cubiko

The Cubiko is SainSmart's compact enclosed CNC, listed at **$399** when we checked. Its enclosure helps with dust and noise indoors, but its work area limits how large a sign you can make in one piece.

{{product: genmitsu-cubiko}}

### Genmitsu 4040-PRO MAX

For bigger signs, the 4040-PRO MAX gives a much larger work area at **$959**. It is a dedicated CNC router, so it is the better choice if signs are going to be a regular project or a side business. Our [best desktop CNC routers for beginners](/en/blog/best-desktop-cnc-routers-for-beginners/) compares more options.

{{product: genmitsu-4040-pro-max}}

## Laser or CNC for signs?

A laser engraver is faster for flat, burned-in lettering and fine detail, while a CNC gives true depth that you can paint and feel. Many sign makers use both. If you are still deciding which to buy first, see [CNC router vs laser engraver](/en/blog/cnc-router-vs-laser-engraver/).

## Safety checklist

- Wear safety glasses and hearing protection while the spindle runs.
- Keep hands away from the bit; use the pause button, not your fingers, to stop it.
- Use dust extraction or a mask; fine hardwood and MDF dust is harmful to breathe.
- Never leave a carve running unattended.

## Our verdict

Your first wood sign is the best way to learn your CNC. Start with a simple V-carved name in poplar or maple, test on scrap, then seal, paint and sand back for crisp letters. If you own a Snapmaker, the **200W CNC Module** gets you carving for under $200; if you want a dedicated machine for larger signs, the **Genmitsu 4040-PRO MAX** has the room to grow.

**Picking a desktop CNC?** See how two popular machines compare in [Genmitsu 4040 PRO MAX vs PROVerXL 4030 V2](/en/compare/genmitsu-4040-pro-max-vs-genmitsu-proverxl-4030-v2/).

## FAQ

**What is the best wood for CNC signs?** Hard maple, cherry and poplar carve clean letters. MDF is excellent for painted signs and practice. Pine is cheap but tears out more.

**What bit do I need to carve a sign?** A 60° or 90° V-bit for lettering and a 1/8 inch flat end mill for pockets and cutouts.

**How deep should I carve letters?** About 1/8 inch for pocketed letters. For V-carving, the depth follows the letter width; let the software calculate it.

**How do I paint carved letters without bleeding?** Seal the surface first, paint the letters, then sand the surface back once the paint is dry.

**Can I carve outdoor signs?** Yes, with a durable wood such as cedar or a sealed hardwood, outdoor paint and a spar urethane or exterior finish.

**Can a 3-in-1 machine carve signs?** Yes. Snapmaker's 200W CNC Module on a Snapmaker 2.0 or Artisan carves wood signs, within the machine's work area.

## Sources

Prices and module details from Snapmaker's and SainSmart's official US stores on 23 December 2026. Carving steps and starting settings are general hobby CNC practice; always follow your machine maker's presets and safety guide.
