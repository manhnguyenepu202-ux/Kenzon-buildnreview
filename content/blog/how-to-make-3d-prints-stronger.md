---
title: How to make 3D prints stronger: walls, infill, orientation, temperature and material (2026)
strapline: Most weak prints are not a filament problem. Walls, print orientation, layer bonding and the right material matter far more than cranking infill to 100 percent.
description: How to make 3D prints stronger, step by step. Add walls before infill, orient layers against the load, print hotter and slower for better layer bonding, pick PETG, ABS/ASA or nylon for tough parts, and know when annealing helps.
date: 2026-12-25
topic: How-to
cover: snapmaker-u1
related: snapmaker-u1, creality-k2-pro-combo, bambu-lab-a1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. Bambu Lab links are plain links and earn us nothing. We haven't tested these printers hands-on. Strength advice comes from common slicer defaults and published material data; printer specs and prices come from the brands' official US stores, checked on 25 December 2026.*

**How do you make a 3D print stronger?** Add **more walls (perimeters) before you add infill**, because walls carry most of the load. **Orient the part so the force runs along the layers**, not across them, since layer lines are the weakest direction. Print a little **hotter and slower** so layers fuse well, use **less part cooling** on tough materials, and switch from PLA to **PETG, ABS/ASA or nylon** when the part needs to bend, take impact or handle heat. Infill above about 40 percent adds weight and time for small gains.

> **Quick answer**
> - **Walls first:** 3–5 walls (about 1.2–2.0 mm with a 0.4 mm nozzle) before raising infill
> - **Top and bottom:** 5–7 layers, or about 1 mm
> - **Infill:** 20–40 percent gyroid or cubic for most functional parts
> - **Orientation:** load along the layers, never trying to peel them apart
> - **Layer bonding:** +5–10 °C nozzle, slower outer walls, less fan on PETG/ABS
> - **Material:** PLA for stiffness, PETG for toughness, ABS/ASA for heat, nylon or CF blends for hard-working parts

## Why 3D prints break where they do

An FDM print is a stack of thin plastic beads. Inside one layer, the beads are fused well and the part behaves a lot like the raw plastic. Between layers, the bond depends on how hot the new layer was when it landed on the old one. That interface is almost always the weakest direction, which is why prints snap cleanly along a layer line.

So "stronger" usually means three things:

1. Putting more material where the stress is (walls, top and bottom skins).
2. Making sure the stress pulls along the layers rather than across them.
3. Getting each layer to fuse properly into the one below.

Changing filament helps too, but a well-oriented PLA bracket with five walls often outlasts a badly oriented PETG one with two walls.

## Step 1: add walls before infill

Walls (perimeters or shells) are the outlines your slicer draws around each layer. Most stress in a part, whether bending, twisting or a screw pulling on it, is concentrated at the outer surface. That is where walls sit.

A common slicer default is two walls, about 0.8 mm thick with a 0.4 mm nozzle. For a functional part, three to five walls is a better starting point. Each added wall adds real cross-section exactly where bending loads are highest.

| Setting | Default in many slicers | For strong functional parts |
|---|---|---|
| Wall count | 2 | 3–5 |
| Wall thickness (0.4 mm nozzle) | 0.8 mm | 1.2–2.0 mm |
| Top layers | 3–5 | 5–7 |
| Bottom layers | 3–4 | 5–6 |
| Infill density | 15 percent | 20–40 percent |
| Infill pattern | Grid or lines | Gyroid or cubic |

**Our rule of thumb:** if you are about to go from 20 to 60 percent infill, try going from 2 to 4 walls first. It usually costs less filament and time for a bigger gain, especially on parts with screw holes, clips and thin sections.

For screw bosses and holes, extra walls matter even more. A hole with two walls has little plastic for threads to bite into. Four walls around the hole, or a slicer modifier that forces solid material around it, makes self-tapping screws hold much better.

## Step 2: pick infill density and pattern

Infill supports the top skin and adds stiffness inside the part, but the gains fall off quickly. Going from 0 to 20 percent makes a big difference. Going from 40 to 100 percent mostly adds weight and print time.

- **Gyroid** spreads strength in all directions, prints quietly and does not cross itself in a way that knocks the nozzle. It is a good default for functional parts.
- **Cubic** and **adaptive cubic** are strong in three directions and print faster than gyroid on many machines.
- **Grid and lines** are fast but weaker in some directions and can cause nozzle collisions at higher densities.
- **Honeycomb** is strong but slow.

For brackets, hooks and tool holders, 25 to 40 percent gyroid with four walls is a solid starting point. For parts that will be clamped, drilled or tapped, 100 percent infill on that region only (a modifier mesh in most slicers) beats printing the whole part solid.

## Step 3: orient the part against the load

This is the step that makes the biggest difference and costs nothing. Before slicing, picture how the part will be loaded and where it would bend or snap.

- **A shelf bracket** printed standing up, with layers stacked vertically, will snap at the corner because the load tries to peel the layers apart. Printed lying on its side, the layers run along the bracket arms and carry the load.
- **A hook** should be printed flat so the curve sits within the layers, not across them.
- **A pin or peg** that will bend sideways is stronger printed lying down than standing up, even though standing up looks neater.
- **Clips and snap fits** should flex within a layer, never across layer lines.

If one orientation needs supports and the strong one does not, accept the supports. A part that needs a little cleanup is better than a part that breaks. Our guide to [removing 3D print supports cleanly](/en/blog/how-to-remove-3d-print-supports-cleanly/) helps with the cleanup.

## Step 4: improve layer bonding

When the new layer lands hot on the one below, the plastic chains mix across the boundary and the bond gets close to the strength of the material. When it lands cool, you get a weak line.

1. **Print hotter.** Raise the nozzle temperature 5 to 10 °C above your usual value, staying inside the range on the spool label.
2. **Use less part cooling on tough materials.** PLA needs strong cooling for overhangs, but PETG, ABS and ASA bond much better with the fan at 0 to 40 percent. Use more fan only on overhangs and bridges.
3. **Slow the outer walls.** Many fast profiles push walls at very high speeds. Dropping outer wall speed helps both bonding and surface quality.
4. **Use a thicker layer or a wider line.** Layer height around 0.2 to 0.28 mm with a 0.4 mm nozzle, and a line width of about 0.45 to 0.5 mm, gives each bead more contact area with the one below.
5. **Keep drafts off the print.** An enclosure, or at least a room without fans and open windows, helps ABS and ASA most, and large PETG parts too.
6. **Check flow.** Under-extrusion leaves gaps between beads. Running a flow calibration from our [3D printer calibration guide](/en/blog/how-to-calibrate-a-3d-printer/) is worth doing before you blame the filament.

## Step 5: choose a tougher material when the job needs it

PLA is stiff and easy, but brittle. It snaps rather than bends, and it softens at around 55 to 60 °C, so it creeps in a hot car or near a heater. When the part needs more, change material.

| Material | Strength character | Heat | Notes |
|---|---|---|---|
| PLA | Stiff, brittle | Softens ~55–60 °C | Fine for brackets indoors; snaps under impact |
| PLA+ / tough PLA | Less brittle than PLA | Similar to PLA | Easy upgrade, same settings |
| PETG | Tough, bends before breaking | ~70–80 °C | Good default for functional parts; see our [PETG guide](/en/blog/how-to-3d-print-petg/) |
| ABS / ASA | Tough, good impact | ~90–100 °C | Needs an enclosure; ASA is better outdoors |
| Nylon (PA) | Very tough, wear resistant | High | Absorbs water fast; dry it and use an enclosure |
| CF-filled (PLA-CF, PETG-CF, PA-CF) | Stiffer, less flexible | Depends on base | Abrasive: use a hardened steel nozzle |
| TPU | Flexible, near unbreakable | Moderate | For bumpers and grips, not stiff parts |

Carbon fibre blends are stiffer, not always tougher. They resist bending well, but some break more suddenly than the plain base material. Pick them for stiffness and dimensional stability, and pick plain PETG, ABS or nylon when impact matters. Our [beginner's guide to PLA, PETG, ABS, ASA and TPU](/en/blog/pla-petg-abs-asa-tpu-beginner-guide/) goes deeper on each one.

Wet filament is a silent strength killer. Moisture boils off in the nozzle, leaving tiny voids in every bead. PETG and nylon suffer most. If a spool pops, strings or prints rough, dry it before blaming your settings.

<p><strong>Need a tougher material?</strong> Get 15% off your first Polymaker order with code <strong>MANHNGUYEN</strong>.</p>

<p><a class="btn btn-dark btn-sm" style="color:#fff;text-decoration:none" href="https://shop.polymaker.com/MANHNGUYEN" rel="sponsored nofollow noopener" target="_blank">Shop Polymaker</a></p>

*Affiliate link: BuildNReview may earn a commission, at no extra cost to you.*

## Step 6: design for strength

Settings cannot fully fix a part that is thin where it is stressed.

- **Add fillets** to inside corners. Sharp corners concentrate stress, and a 2 to 3 mm fillet often stops cracks.
- **Thicken thin sections** under load to at least four line widths so the slicer can fit real walls.
- **Avoid long, thin, vertical features** that bend across layers.
- **Use metal inserts** (heat-set threaded inserts) instead of printed threads for screws you will remove often.
- **Split parts** that need strength in two directions and bolt or glue them, so each piece can be printed in its best orientation.

## Step 7: post-processing that can help

**Annealing** means heating a finished part below its melting point so the plastic partly crystallises. Some PLA and specialty "annealable" PLA blends get stiffer and much more heat resistant after annealing, but the part also shrinks and can warp a few percent, so test small pieces first and follow the filament maker's guidance. It is not worth it for most everyday parts.

**Coatings** such as epoxy add a hard skin and seal the surface. They help a little with surface wear and water but do not fix weak layer bonding.

## Quick strength checklist

| Check | What to do |
|---|---|
| Walls | 3–5 walls before raising infill |
| Skins | 5–7 top layers, 5–6 bottom layers |
| Infill | 20–40 percent gyroid or cubic; solid only where screws go |
| Orientation | Load along the layers |
| Temperature | +5–10 °C within the spool's range |
| Cooling | Lower fan on PETG, ABS, ASA |
| Speed | Slower outer walls |
| Material | Match to impact, heat and stiffness needs |
| Filament | Dry before printing tough parts |
| Design | Fillets, thicker load paths, heat-set inserts |

## Printers that handle tough materials well

You can print strong PLA and PETG parts on almost any modern printer. ABS, ASA and nylon are where an enclosed printer earns its place, because a warm, draft-free chamber improves layer bonding and stops warping. These two enclosed printers were in stock on their official US stores when we checked.

### Snapmaker U1

{{product: snapmaker-u1}}

The U1 is an enclosed CoreXY toolchanger with four independent toolheads and a 270 × 270 × 270 mm build volume. For strong parts, the toolheads let you load a tough material for the part and a different one for easy-release support interfaces in another toolhead, without purging one nozzle between them. Snapmaker listed it at $699 (from $999) on 25 December 2026.

### Creality K2 Pro Combo

{{product: creality-k2-pro-combo}}

A 300 mm cube CoreXY printer with a heated chamber and the four-spool CFS system, which suits ABS, ASA and other engineering filaments that need warmth to bond. Creality listed the K2 Pro Combo at $749 (from $1,099) on 25 December 2026; the newer Combo V2 bundle was sold out.

If you mostly print PLA and PETG, an open-frame printer such as the Bambu Lab A1 is enough. Before any big print, our [3D printer maintenance checklist](/en/blog/3d-printer-maintenance-checklist/) helps keep extrusion consistent, which matters for strength as much as any setting.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### Does 100 percent infill make the strongest print?

It makes the heaviest print, not always the strongest per gram. Extra walls and better orientation usually add more strength than going above about 40 percent infill. Use 100 percent only on small parts or local regions around screws and pins.

### Are more walls or more infill better for strength?

More walls, in most cases. Bending and twisting stress is highest at the surface, where walls sit. Going from two to four walls usually beats doubling infill for the same filament.

### What is the strongest infill pattern?

Gyroid and cubic are strong in all directions and good defaults. Honeycomb is also strong but slow. Lines and grid are fast but weaker in some directions. Pattern matters less than walls and orientation.

### Is PETG stronger than PLA?

PETG is tougher. It bends before breaking and handles more heat, while PLA is stiffer but snaps under impact. For parts that take shocks or sit in a warm car, PETG is usually the better choice.

### Does printing hotter make parts stronger?

Usually, up to a point. A nozzle 5 to 10 °C hotter within the spool's range improves layer fusion. Too hot causes stringing, sagging and weaker details, so change it in small steps.

### Does layer height affect strength?

Yes, a little. Very thin layers have more layer interfaces and can be weaker across layers. Around 0.2 to 0.28 mm with a 0.4 mm nozzle is a good balance for functional parts.

### Should I anneal my PLA parts?

Only if you need more heat resistance and can accept a few percent shrinkage or warping. Test a small part first and follow the filament maker's instructions; many everyday parts do not need it.
