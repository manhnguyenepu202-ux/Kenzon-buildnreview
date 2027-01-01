---
title: How to 3D scan an object and 3D print it: a beginner's guide (2026)
strapline: From a broken knob to a printed copy: which scanner fits the size of the part, how to prep it, and how to turn the scan into a file your printer can use.
description: How to 3D scan an object and 3D print it: pick a scanner by object size, prep shiny parts, clean the mesh and print. Scanners from $239, priced 22 December 2026.
date: 2026-12-22
topic: Buying advice
cover: revopoint-pop-3-plus
related: 3dmakerpro-moose-lite, revopoint-pop-3-plus, einstar-2, snapmaker-u1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these scanners hands-on. This guide uses official store prices and specs read on 22 December 2026.*

**To 3D scan an object and 3D print it**, you scan the object from every side with a 3D scanner, let the scanner software join the views into one mesh, fill any holes, export it as an STL or 3MF file, then slice and print it like any other model. A clean copy takes four stages: pick the right scanner, prep the object, fix the mesh, print and check the fit.

The scanner you need depends mostly on the size of the object. For small parts on a budget, the [3DMakerpro Moose Lite](/en/review/3dmakerpro-moose-lite/) starts at $239. For mid-size objects, the [Revopoint POP 3 Plus](/en/review/revopoint-pop-3-plus/) is $557. For larger objects and shiny parts, the [Einstar 2](/en/review/einstar-2/) is $1,249.

> **Quick picks**
> - **Cheapest way to start:** 3DMakerpro Moose Lite, $239 ($275 with turntable)
> - **Best all-round for beginners:** Revopoint POP 3 Plus, $557 (mini turntable included)
> - **Larger objects and fine detail:** Einstar 2, $1,249

## The three scanners side by side

| Scanner | Price on 22 Dec 2026 | Object size | Detail listed | Export formats |
|---|---|---|---|---|
| 3DMakerpro Moose Lite | $239 (no turntable), $275 (with turntable) | 15 mm to 1,500 mm | 0.05 mm accuracy, 0.10 mm resolution | OBJ, STL, PLY, ASC |
| Revopoint POP 3 Plus | $557 Standard, $647 Advanced | 20 mm to 2 m | 0.08 mm single-frame accuracy | PLY, OBJ, STL, ASC, 3MF, GLTF, FBX |
| Einstar 2 | $1,249 | From 10 mm (laser HD mode) | 0.05 mm to 10 mm resolution (HD) | STL, OBJ, PLY, 3MF, ASC |

All three export STL or 3MF, which every slicer reads.

## Step 1: Pick the scanner for your object size

**Small parts (a knob, a bracket, a figurine):** the Moose Lite or the POP 3 Plus. Both work best on a turntable that spins the part in front of the scanner.

**Mid-size objects (a shoe, a helmet, a car part):** the POP 3 Plus. Its 150 to 400 mm working distance and 2 m upper limit cover most things you'd carry in two hands.

**Shiny, dark or large objects:** the Einstar 2. It uses 17 blue laser lines for fine detail plus an infrared mode for larger objects. Laser lines cope with reflective surfaces better than the structured light most budget scanners use.

![Revopoint POP 3 Plus 3D scanner](https://cdn.shopify.com/s/files/1/0538/9533/2027/files/POP3Plus3DScanner_cac5cf06-4573-4b7d-803a-d2605ff2b845.jpg?v=1792656228)

## Step 2: Prep the object

Most failed scans come from the object, not the scanner.

- **Shiny, clear or very dark surfaces:** coat them with a removable scanning spray, which leaves a thin matte layer.
- **Plain, smooth objects:** add a few small markers or a textured mat so the software can track the turns.
- **Light:** use soft, even light. Strong sun or a spotlight causes gaps.
- **Placement:** put small parts on a turntable at the scanner's sweet spot (150 to 400 mm away for the POP 3 Plus and the Moose Lite).

## Step 3: Scan from every side

1. **Scan the top half** with one full turn on the turntable.
2. **Flip the object** and scan the other side.
3. **Let the software align** the two scans. Most do it automatically from shared features; you may need to pick three matching points by hand.
4. **Check for holes** under the object and in deep pockets, and scan those spots again by hand.

## Step 4: Turn the scan into a printable file

A raw scan is a mesh of millions of triangles with gaps. Before printing:

1. **Fuse and mesh** the point cloud in the scanner software.
2. **Fill holes** so the model is watertight. Slicers can't print an open shell.
3. **Simplify** the mesh. A few hundred thousand triangles is plenty for printing.
4. **Check the scale.** Measure one feature on the real part with calipers and compare it with the model.
5. **Export STL or 3MF.**

For a replacement part that has to fit, it is often better to use the scan as a guide and redraw the part in CAD. Scans capture wear and small distortions, and a redrawn part prints with clean, exact surfaces.

## Step 5: Slice and print

Open the file in your slicer, choose the material, and print a test first.

- **Pick the right filament.** PLA is easy for display copies; PETG or ASA are tougher for parts that see heat or load. See our [PLA, PETG, ABS, ASA and TPU guide](/en/blog/pla-petg-abs-asa-tpu-beginner-guide/).
- **Print a small test** of the critical feature, such as a hole or a clip, before the full part.
- **Adjust and reprint.** If a hole is tight, scale it in the slicer or fix it in CAD.

If you print in several colors, a multicolor printer helps. The [Snapmaker U1](/en/review/snapmaker-u1/) was $749 on 1 January 2027 with four toolheads and a 270 × 270 × 270 mm build volume. Our [best 3D printers for beginners](/en/blog/best-3d-printers-for-beginners/) lists more options.

{{product: snapmaker-u1}}

## The three scanners in detail

### 3DMakerpro Moose Lite: cheapest way to start

**Best for:** small parts and hobby scans on a tight budget.

3DMakerpro lists 0.05 mm accuracy, 0.10 mm resolution and a 15 mm to 1,500 mm object range. It captures mono (gray) texture, not color.

![3DMakerpro Moose Lite 3D scanner](https://cdn.shopify.com/s/files/1/0563/9290/8869/files/Moose_Lite_2560x2560_8210c8fa-bd21-4129-aff2-b33acfda806d.png?v=1720517170)

**Know before you buy:** the $239 Standard kit has no turntable; the $275 Premium kit adds one, and small parts are much easier with it. The listed computer minimum is an Intel i5 8th gen, 16 GB RAM and an MX250 graphics card, with an RTX 3060 recommended. Comparing it with the full Moose? See [3DMakerpro Moose vs Moose Lite](/en/compare/3dmakerpro-moose-vs-3dmakerpro-moose-lite/).

{{product: 3dmakerpro-moose-lite}}

### Revopoint POP 3 Plus: best all-round for beginners

**Best for:** beginners who want one scanner for small and mid-size objects, with color.

Revopoint lists 0.08 mm single-frame accuracy, a 150 to 400 mm working distance and objects from 20 mm to 2 m. It exports the widest set of formats here, including 3MF, GLTF and FBX.

**Know before you buy:** the $557 Standard kit includes a mini turntable; the $647 Advanced kit has a dual-axis turntable that tilts the part as it turns. The page showed "Low stock" on 22 December. Revopoint also sells a $1,079 bundle with Revo Design software for turning scans into CAD.

{{product: revopoint-pop-3-plus}}

### Einstar 2: larger objects and fine detail

**Best for:** car parts, cosplay pieces and shiny objects where budget scanners struggle.

The Einstar 2 combines a 17-line blue laser HD mode with an infrared mode. Einstar lists resolution from 0.05 mm to 10 mm in HD mode, and a minimum object size of 10 mm (HD) or 50 mm (infrared).

![Einstar 2 3D scanner](https://cdn.shopify.com/s/files/1/0677/2323/1387/files/einstar2_1_fc16b46d-900b-448a-af58-0a7ffee3f657.jpg?v=1775012881)

**Know before you buy:** Einstar did not list a numeric accuracy on the page we read. At $1,249 it costs more than twice the POP 3 Plus. A bundle with EXModel Personal software was $1,474. For the head-to-head, read [Einstar 2 vs Revopoint POP 3 Plus](/en/compare/einstar-2-vs-revopoint-pop-3-plus/).

{{product: einstar-2}}

## Which scanner should you buy?

- **Small parts, tight budget:** Moose Lite Premium ($275, with turntable).
- **One scanner for most home jobs:** POP 3 Plus Standard ($557).
- **Large or shiny objects:** Einstar 2 ($1,249).

For more scanners, see our [best 3D scanners](/en/best/best-3d-scanners/), [best budget 3D scanners](/en/best/best-budget-3d-scanners/) and [best 3D scanners for small parts](/en/best/best-3d-scanners-for-small-parts/).

## FAQ

### Can you 3D scan an object and print it?

Yes. A 3D scanner captures the shape as a mesh, the scanner software exports it as an STL or 3MF file, and a slicer turns that file into a print. You usually need to fill holes and check the scale first. For parts that must fit precisely, many makers redraw the part in CAD using the scan as a guide.

### What is the cheapest 3D scanner for 3D printing?

Of the scanners we track, the 3DMakerpro Moose Lite was the cheapest on 22 December 2026 at $239, or $275 with a turntable. It exports STL and OBJ and captures objects from 15 mm. It scans in gray, not color, which doesn't matter for printing.

### Can a phone 3D scan for printing?

Phone apps can capture rough shapes, which is fine for statues and display pieces. For parts that need to fit, a dedicated scanner is more accurate: the scanners here list accuracy or resolution around 0.05 to 0.1 mm, which phone apps generally don't publish.

### Why does my 3D scan have holes?

Holes come from spots the scanner never saw, such as the underside, deep pockets, or shiny and dark areas that scatter the light. Scan the object again from those angles, use a matte scanning spray on shiny parts, and fill small gaps in the software before export.

## Sources

- <a href="/go/3dmakerpro-moose-lite" rel="sponsored nofollow noopener" target="_blank">3DMakerpro Moose Lite product page (3DMakerpro store)</a>
- <a href="/go/revopoint-pop-3-plus" rel="sponsored nofollow noopener" target="_blank">Revopoint POP 3 Plus product page (Revopoint store)</a>
- <a href="/go/einstar-2" rel="sponsored nofollow noopener" target="_blank">Einstar 2 product page (Einstar US store)</a>
- <a href="/go/snapmaker-u1" rel="sponsored nofollow noopener" target="_blank">Snapmaker U1 product page (Snapmaker US store)</a>
