---
title: How to print TPU and other flexible filaments without jams (2026)
strapline: Shore hardness, direct drive, slow speeds and dry spools: a step-by-step guide to printing flexible parts that come out right the first time.
description: How to print TPU flexible filament: choosing Shore hardness, why direct drive matters, the speed, temperature and retraction settings to start with, drying, bed adhesion and fixes for jams and stringing.
date: 2026-12-23
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, bambu-lab-a1, bambu-lab-h3c, snapdryer-bundle
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores as listed in our product pages on 23 December 2026.*

TPU (thermoplastic polyurethane) is the filament you reach for when a part has to bend, grip, seal or absorb a knock: phone cases, watch straps, feet for furniture, gaskets, drone bumpers and tyres for toy cars. It is also the filament that jams more printers than any other, because a soft strand buckles inside the extruder instead of being pushed into the nozzle.

The fix is not a special printer. It is the right hardness, a short and well-supported filament path, slow and steady speeds, and a dry spool. This guide walks through each one, with starting settings you can adjust.

> **Key takeaways**
> - Start with **95A TPU**. It is firm enough to print on most direct-drive printers. Softer grades (85A and below) are much harder.
> - **Direct drive** extruders handle TPU far better than Bowden setups.
> - Print **slowly**: around 20 to 40 mm/s, or limit volumetric flow to a few mm³/s.
> - **Dry the spool.** TPU absorbs moisture fast, and wet TPU strings and bubbles badly.
> - Use **little or no retraction**, and turn off ironing and fast travel tricks until the basics work.

## TPU, TPE and Shore hardness

Flexible filaments are rated on the **Shore A** scale. Lower numbers are softer:

| Hardness | Feels like | Typical uses | How hard to print |
|---|---|---|---|
| 98A | Firm, slightly bendy | Protective bumpers, hard-wearing parts | Easy on most direct-drive printers |
| 95A | A shoe sole | Phone cases, straps, feet, gaskets | Easy to moderate; the best first TPU |
| 90A to 85A | A rubber band | Grips, soft seals | Moderate to hard; slow and careful |
| 80A and below | A gummy sweet | Soft robotics, very squishy parts | Hard; often needs special hardware |

TPE is a broader family of flexible plastics. Many products sold as "flexible" are TPE and are usually softer and stickier than TPU. If the label doesn't say a Shore number, assume it is soft.

For a first project, buy a 95A TPU from a known filament brand. Our [beginner filament guide](/en/blog/pla-petg-abs-asa-tpu-beginner-guide/) compares TPU with PLA, PETG, ABS and ASA.

## Why the extruder matters so much

Imagine pushing a cooked noodle through a straw. If the noodle has to travel a long way through a loose tube, it bunches up before it gets to the end. That is what happens to soft TPU in a **Bowden** printer, where the motor pushes filament through a long PTFE tube to a distant hotend.

A **direct-drive** extruder sits right on top of the hotend, so the filament only has to travel a few centimetres from the drive gears to the melt zone. The best extruders for TPU also have a constrained path: the filament is guided closely between the gears and the hotend, with no gaps where it can escape sideways.

Most modern printers use direct drive, including the [Snapmaker U1](/en/review/snapmaker-u1/) (each of its four toolheads is direct drive) and the [Bambu Lab A1](/en/review/bambu-lab-a1/). Snapmaker lists TPU among the materials the U1 prints with its standard open-frame setup.

### What about multi-colour systems?

Automatic material systems that feed filament from a box through long tubes, such as an AMS or CFS, generally don't handle soft TPU well. Feed TPU from an external spool holder instead. A toolchanger has an advantage here: you can give TPU its own toolhead and spool, and print it alongside PLA in the same part, for example a rigid case with soft corners. The [Bambu Lab H3C](/en/review/bambu-lab-h3c/) goes further with a dedicated 2.85 mm TPU tool for very soft grades, at a much higher price.

## Step 1: dry the spool first

TPU absorbs water from the air quickly. Wet TPU pops and hisses in the nozzle, prints with bubbles and rough walls, and strings badly no matter how you tune retraction.

- Dry a new or opened spool before printing. Many filament makers suggest around 50 to 55 °C for several hours; follow the temperature on your spool's label.
- Print straight from a dry box if you can. A heated dryer and storage box such as the [SnapDryer bundle](/en/review/snapdryer-bundle/), which lists TPU among its supported materials, keeps the spool dry for the whole print.

Our [filament drying guide](/en/blog/how-to-dry-3d-printer-filament/) covers ovens, food dehydrators and dedicated dryers.

## Step 2: prepare the printer

1. **Check the path.** Make sure the filament runs straight into the extruder from the spool, without sharp bends. Use a spool holder that turns freely; TPU is stretchy, and a stiff spool will pull on the strand.
2. **Loosen the extruder tension a little**, if your extruder has an adjustment. Too much pressure squashes the soft filament so it can't feed. Too little and it slips. Many printers have a setting you shouldn't need to change for 95A; adjust only if you see grinding.
3. **Clean the nozzle.** Leftover PETG or ABS inside the hotend can make TPU stick and jam. Purge with the new filament until it comes out clean.
4. **Choose the plate.** TPU sticks very well to textured PEI. On smooth PEI or glass it can bond too strongly; a light layer of glue stick acts as a release agent so you don't tear the plate when removing the part.

## Step 3: starting settings

These are general starting points for 95A TPU on a direct-drive printer. Your filament's label is the first authority; then fine-tune with the tests below.

| Setting | Start here | Why |
|---|---|---|
| Nozzle temperature | 220 to 235 °C (check the label) | Too cold and it can't flow fast enough; too hot and it strings |
| Bed temperature | 40 to 60 °C | Enough to stick, not so hot that it bonds permanently to smooth plates |
| Print speed | 20 to 40 mm/s | Keeps pressure low so the filament doesn't buckle |
| Max volumetric speed | 2 to 5 mm³/s | The most reliable way to slow every move at once |
| First layer speed | 10 to 20 mm/s | Good adhesion without stretching the first lines |
| Retraction | Off, or 0.5 to 1 mm at 20 to 30 mm/s | Long retractions stretch and jam TPU |
| Cooling fan | 30 to 60% | Some cooling for overhangs; too much weakens layer bonds |
| Travel | Avoid crossing walls on | Reduces stringing without retraction |

Many slicers, including Bambu Studio, OrcaSlicer and Snapmaker's own software, include TPU profiles. Start from the profile for your filament type, then make the changes that the tests point to.

**Limiting volumetric speed** is the single most useful setting. Fast printers can move the head quickly on infill and long walls, and a speed limit in mm/s doesn't stop the extruder from pushing too much plastic per second on thick lines. A volumetric limit caps everything, so the extruder always works within what soft filament can handle.

<p><strong>Looking for a spool of TPU?</strong> Get 15% off your first Polymaker order with code <strong>MANHNGUYEN</strong>.</p>

<p><a class="btn btn-dark btn-sm" style="color:#fff;text-decoration:none" href="https://shop.polymaker.com/MANHNGUYEN" rel="sponsored nofollow noopener" target="_blank">Shop Polymaker</a></p>

*Affiliate link: BuildNReview may earn a commission, at no extra cost to you.*

## Step 4: run two quick tests

Once the spool is dry and settings are loaded, print two small tests before your real part:

1. **A temperature tower**, from about 240 °C down to 215 °C in 5 °C steps. Choose the coolest section with smooth, strong walls and good bridges. TPU often looks best slightly hotter than you expect, because it needs to flow freely at low pressure.
2. **A retraction test.** Print it with retraction off first. If strings appear, add retraction in 0.2 mm steps. If strings persist with dry filament, lower the temperature by 5 °C rather than adding more retraction.

Our [3D printer calibration guide](/en/blog/how-to-calibrate-a-3d-printer/) explains each test in detail and the order to run them in.

## Step 5: design and slice for flexibility

TPU behaves differently from rigid plastic, so a few slicer choices change how the part feels:

- **Infill controls squishiness.** A phone case with 100% infill is firm; 15 to 30% gyroid infill gives a soft, springy part. Fewer walls make a part bend more.
- **Wall count controls strength.** For straps and hinges, use more walls and less infill so the part bends without tearing.
- **Avoid fine supports.** TPU supports bond strongly and are hard to remove. Orient the part to avoid them, or use tree supports with a larger gap.
- **Layer height.** 0.2 mm is a good balance; thinner layers take longer and don't add much flexibility.
- **Combine materials.** On a multi-toolhead printer like the U1, you can print a rigid PLA body with TPU feet or edges in one job. Use a wider "interface" overlap in the slicer so the two plastics grip each other.

## Troubleshooting TPU

**The filament buckles or tangles at the extruder.** Slow down: lower the max volumetric speed first. Check the filament path for gaps, and reduce retraction or turn it off.

**Under-extrusion and gaps.** The extruder may be slipping. Increase temperature by 5 °C, lower speed, and check that the extruder tension isn't too tight or too loose.

**Heavy stringing.** Dry the filament. Then lower the temperature in 5 °C steps and turn on travel settings that keep the nozzle over the part.

**The part is stuck to the bed.** Let the bed cool fully; many TPU parts release on their own. Use glue stick as a release layer on smooth plates next time.

**Blobs and zits on the surface.** Lower the temperature slightly and set the seam to "aligned" or "rear" so blobs end up in one place.

**The print is too stiff or too soft.** Change infill percentage and wall count, not temperature.

## Which printers make TPU easy

{{product: snapmaker-u1}}

The Snapmaker U1 ($699) has four direct-drive toolheads and lists TPU among its materials. Dedicating one toolhead to TPU lets you combine soft and rigid parts in a single print, with far less purge waste than single-nozzle colour systems.

{{product: bambu-lab-a1}}

The A1 ($259) is a low-cost direct-drive printer with good default profiles. Feed TPU from an external spool rather than the AMS lite.

{{product: bambu-lab-h3c}}

The H3C adds a dedicated 2.85 mm TPU tool for very soft grades. It is a much bigger spend, so it only makes sense if soft TPU is a regular part of your work.

{{product: snapdryer-bundle}}

Dry TPU prints well; wet TPU doesn't. A heated dry box keeps the spool ready to use.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

**Can I print TPU on a Bowden printer?**
Harder grades like 95A or 98A can work if you print very slowly and keep retraction short, but it is much harder than on direct drive. Soft grades are rarely worth trying.

**What speed should I print TPU at?**
Start around 20 to 40 mm/s, and set a maximum volumetric speed of a few mm³/s so long lines don't overload the extruder.

**Why does TPU string so much?**
Usually moisture. Dry the spool first, then fine-tune temperature and travel settings. TPU tolerates only small retractions.

**Can I use TPU in a multi-colour system?**
Soft TPU rarely feeds reliably through long tubes. Use an external spool, or a toolchanger toolhead set aside for TPU.

**How do I make TPU parts softer?**
Use a softer Shore hardness, lower infill and fewer walls. Gyroid infill gives an even, springy feel.
