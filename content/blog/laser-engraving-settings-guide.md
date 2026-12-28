---
title: Laser engraving settings explained: power, speed, passes and focus for beginners (2026)
strapline: What each setting does, how to find the right values for any material with a test grid, and how Snapmaker, xTool and Creality machines change the starting point.
description: Laser engraving settings explained: power, speed, line interval, passes and focus, plus a test-grid method for Snapmaker, xTool and Creality lasers.
date: 2026-12-23
topic: How-to
cover: snapmaker-40w-laser-module
related: snapmaker-10w-laser-module, snapmaker-40w-laser-module, xtool-s1, creality-falcon2-22w, snapmaker-artisan-3-in-1
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these lasers hands-on. This guide uses official specs and store prices read on 23 December 2026, plus general laser practice.*

**What are the right laser engraving settings?** There is no single answer, because power, speed and material change from machine to machine. The reliable method is to start from your software's material library, then burn a small **test grid** that varies power and speed on a scrap of the same material, and pick the square that looks best. For engraving, use lower power and higher speed; for cutting, use high power, slow speed and enough passes to go through.

Most beginners copy numbers from a video and get a scorched or faint result, because their laser, lens and material are different. This guide explains what each setting does, gives a test method that works on any diode laser, and shows how module power changes what is possible.

> **Quick answer**
> - **Power:** how hard the laser burns. More power, darker and deeper.
> - **Speed:** how fast the head moves. Faster, lighter.
> - **Lines per inch or line interval:** how close engraving lines are. Tighter, darker and slower.
> - **Passes:** repeat the job to go deeper or cut thicker material.
> - **Focus:** the beam must be focused on the surface, or slightly into the material for cutting.
> - **Find your values:** a 5 × 5 power and speed test grid on scrap.

![Snapmaker 40W laser module with air assist](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/Snapmaker_40W_Laser_Module_with_Air_Assist.jpg?v=1775137972)

## The five settings that matter

| Setting | What it does | If too high | If too low |
|---|---|---|---|
| Power (%) | Energy the laser puts in | Scorching, charred edges, flare-ups | Faint or no mark |
| Speed (mm/s or mm/min) | How fast the head moves | Faint, uneven marks | Burn marks, wide lines, fire risk |
| Line interval or LPI | Spacing between engraving lines | Lines too far apart, stripy fill | Overburn, slow jobs |
| Passes | How many times the job runs | Overcut, wider kerf | Doesn't cut through |
| Focus height | Where the beam is smallest | Blurry, weak marks | Blurry, weak marks |

Two more matter on many machines:

- **Air assist:** a stream of air at the beam that clears smoke and cuts flare-ups. It makes cuts cleaner and safer. Read our [laser air assist guide](/en/blog/laser-air-assist-explained/).
- **Mode:** line (vector) mode follows paths for cutting and outlines; fill (raster) mode sweeps back and forth to engrave areas and photos.

## How to make a power and speed test grid

1. **Use the same material** you will engrave, from the same sheet or batch. Wood varies a lot between sheets.
2. **Focus the laser** using your machine's autofocus or focus tool.
3. **Make a grid of 25 small squares** in your software: power rises across the columns (for example 20%, 40%, 60%, 80%, 100%), speed rises down the rows.
4. **Label it.** Many laser programs have a built-in material test tool that draws this grid for you.
5. **Run it with air assist on** and watch the whole time.
6. **Pick the best square.** For engraving, the even, clean colour you want. For cutting, the fastest setting that went right through.
7. **Write it down** with the machine, material and thickness. That becomes your own material library.

Repeat the test when you change material, thickness, lens or module.

## Starting points by material

These are general tendencies, not exact numbers. Always run a test grid.

| Material | Engraving | Cutting with a diode laser |
|---|---|---|
| Basswood and plywood | Medium power, high speed | Possible in thin sheets with several passes |
| MDF | Medium power | Thin sheets only; produces a lot of smoke |
| Vegetable-tanned leather | Low power, high speed | Thin leather only |
| Card and paper | Very low power, very high speed | Low power, watch for fire |
| Dark or opaque acrylic | Low to medium power | Possible in thin sheets |
| Clear acrylic | Poor with a blue diode | Use a CO2 laser instead |
| Anodised aluminium | Removes the coating with fine settings | Not possible with a diode |

Never laser PVC, vinyl or chromium-tanned leather. Our [diode laser materials guide](/en/blog/what-can-a-diode-laser-cut-and-engrave/) has the full list.

## How module power changes your settings

A higher-watt diode module gives you more room in the grid: you can cut thicker material, use fewer passes or engrave faster.

| Laser | Type and power | Notes from the maker | Price checked |
|---|---|---|---|
| [Snapmaker 10W laser module](/en/review/snapmaker-10w-laser-module/) | 10W diode | Snapmaker claims cuts in 8 mm basswood; autofocus and camera | $149 |
| [Snapmaker 40W laser module](/en/review/snapmaker-40w-laser-module/) | 40W diode, air assist | Class 4 laser; for faster, deeper work on Snapmaker machines | $429 |
| [xTool S1](/en/review/xtool-s1/) | 40W diode, enclosed | Class 1 enclosed design | $1,448 |
| [Creality Falcon2 22W](/en/review/creality-falcon2-22w/) | 22W diode | Open-frame | $549 |

Prices are from each brand's US store as recorded in our product pages on 23 December 2026. Our [Snapmaker 10W vs 40W comparison](/en/compare/snapmaker-10w-laser-module-vs-snapmaker-40w-laser-module/) covers the module choice in more depth.

{{product: snapmaker-40w-laser-module}}

{{product: snapmaker-10w-laser-module}}

## Focus: the setting beginners forget

A laser beam is only small and powerful at its focal point. If the head is too high or too low, the spot spreads out and the same power makes a weak, blurry mark.

- **Engraving:** focus on the surface.
- **Cutting thick material:** many makers suggest focusing slightly into the material, so the beam stays narrow through the cut. Check your machine's manual.
- **Autofocus:** the Snapmaker 10W module lists autofocus, which removes the guesswork when you change material thickness.

## Engraving photos

Photos need extra steps. Convert to greyscale, raise contrast, and use a dithering mode (such as Jarvis or Stucki) so the laser can simulate shades. Test on a small crop first. Lighter woods like basswood and maple show detail best.

## Safety first

- Never leave a running laser alone.
- Wear goggles rated for your laser's wavelength, unless you use an enclosed Class 1 machine with its lid closed.
- Vent smoke outside or through a purifier.
- Keep a fire extinguisher nearby.

Our [laser engraver safety setup guide](/en/blog/laser-engraver-safety-setup/) covers each step.

{{product: xtool-s1}}

**Choosing a laser?** Compare [xTool S1 vs xTool M2](/en/compare/xtool-s1-vs-xtool-m2/) or browse [the best portable laser engravers](/en/best/best-portable-laser-engravers/).

## FAQ

**What speed and power should I use to engrave wood?** Start with medium power and high speed, then run a test grid on a scrap of the same wood. Every laser, lens and wood sheet is different, so copied numbers rarely match.

**Why is my laser engraving too dark or burnt?** Power is too high, speed too low or line interval too tight. Raise speed first, then lower power. Air assist also reduces scorching.

**Why won't my laser cut all the way through?** Not enough power or passes, a dirty lens or the focus is off. Check focus, clean the lens and add a pass before raising power.

**Do I need air assist for engraving?** It helps with cleaner results and less fire risk, and it is very helpful for cutting. The Snapmaker 40W module includes air assist.

## Sources

Specs and prices from the brands' official US stores as recorded in our product pages on 23 December 2026, and our earlier laser guides. The test-grid method is general laser practice. We have not run these lasers ourselves.
