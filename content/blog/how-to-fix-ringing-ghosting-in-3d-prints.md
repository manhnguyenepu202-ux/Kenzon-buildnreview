---
title: How to fix ringing and ghosting in 3D prints: 8 fixes (2026)
strapline: Faint ripples next to sharp corners and letters are vibrations printed into the part. Here is how to stop them, from tightening belts to input shaping and slower acceleration.
description: How to fix ringing (ghosting) in 3D prints: tighten belts and screws, lower acceleration and jerk, run input shaping, steady the printer and slow outer walls.
date: 2026-12-27
topic: How-to
cover: creality-k2-combo
related: snapmaker-u1, creality-k2-combo, flashforge-ad5x
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these printers hands-on. Prices come from the brands' official US stores on 27 December 2026.*

**How do you fix ringing and ghosting in 3D prints?** Ringing (also called ghosting or echoing) is a set of faint ripples that repeat the shape of a sharp corner, hole or letter a few millimeters further along the wall. It's caused by the print head or bed vibrating after a sudden change of direction. Fix it in this order: **tighten the belts and frame screws**, **put the printer on a solid surface**, **run input shaping** (resonance compensation) if your printer or firmware supports it, then **lower acceleration and jerk** for outer walls. Slowing the outer wall alone often removes most of it.

Ringing is a mechanics problem, not a filament problem. Every time the head stops and turns at a corner, the frame, belts and the moving mass keep moving for a fraction of a second and wobble back and forth. The nozzle prints that wobble into the wall as fading ripples. Heavier moving parts, looser belts and higher accelerations all make it worse.

> **Quick answer**
> 1. Tighten X and Y belts to the tension the manual gives.
> 2. Tighten frame, gantry and bed screws; check eccentric nuts on V-wheels.
> 3. Put the printer on a heavy, stable table or a concrete paver.
> 4. Run input shaping or resonance calibration.
> 5. Lower outer-wall acceleration (try halving it).
> 6. Lower jerk or square corner velocity.
> 7. Slow the outer wall speed.
> 8. Reduce moving mass: lighter print head parts, no heavy bed accessories.

![Creality K2 Combo 3D printer](https://cdn.shopify.com/s/files/1/0893/0603/8637/files/K2_Combo-_1.png?v=1762073455)

## Ringing, ghosting or something else?

Ringing is easy to mix up with other surface problems. Look at where the marks are:

| What you see | Likely cause | Fix |
|---|---|---|
| Ripples right after corners, holes or text, fading out | Ringing / ghosting | This guide |
| Even, regular lines across the whole wall | Z wobble or a bent lead screw | Check Z rods and couplers |
| Fine, repeating pattern on every wall, even long flat ones | Vertical fine artifacts (VFA), often from motors or belts | Change speed, check belts and pulleys |
| Wavy lines that match layer height bands | Inconsistent extrusion | Check filament diameter, extruder |
| Bulge only at the bottom | Elephant's foot | See [how to fix elephant's foot](/en/blog/how-to-fix-elephants-foot-in-3d-prints/) |

A good test model is a calibration cube with embossed letters, or a ringing tower. Look at the wall just after the letters and the corners in raking light.

## 1. Tighten the belts

Loose belts stretch when the head changes direction and spring back, which is exactly the motion ringing prints. Belts that are too tight wear bearings and motors, so follow your printer's guide. Many printers have a tensioner knob or a printed tension value; some apps play a tone to check belt frequency. Tension both X and Y, and on CoreXY printers make sure the two belts match each other.

## 2. Tighten the frame and moving parts

Check the screws that hold the frame, the gantry and the print head. On bed-slinger printers with V-wheels, the eccentric nuts should be snug: the wheel should turn with a little resistance and the carriage shouldn't wobble when you push it. A loose bed or a loose print head mount produces strong ringing.

## 3. Put the printer on something solid

A fast printer shaking a flimsy table makes the whole table part of the vibration. Move it to a heavy desk, or set it on a concrete paver or a thick wooden board on rubber or foam feet. This is a cheap fix that often helps more than people expect, especially with fast bed-slingers.

## 4. Run input shaping (resonance compensation)

Input shaping is firmware that measures the frequencies at which your printer vibrates and then shapes each movement to cancel them. It's the main reason modern printers can run at 500 mm/s and still print clean corners. Klipper-based and many recent stock firmwares include it; some printers measure it automatically with a built-in accelerometer, others need you to print a test tower and enter the frequency.

Run it again after moving the printer, changing the print head or tightening belts, because each of those changes the resonance.

![Snapmaker U1 four-toolhead 3D printer](https://cdn.shopify.com/s/files/1/0585/1499/7435/files/SnapmakerU13DPrinter_2.webp?v=1784886329)

## 5. Lower acceleration for outer walls

Acceleration controls how hard the head speeds up and slows down. Ringing grows with acceleration, so lowering it is the most reliable slicer fix. Most slicers let you set **outer wall acceleration** separately from infill and travel, so you can keep prints fast inside and smooth outside.

| Setting | Where to start | Effect on ringing |
|---|---|---|
| Outer wall acceleration | Half your default | Big improvement |
| Jerk / square corner velocity | Lower by 25 to 50% | Softer corners |
| Outer wall speed | 100 to 150 mm/s on fast printers, 40 to 60 mm/s on older ones | Moderate improvement |
| Inner wall and infill acceleration | Leave as is | Keeps print time down |

## 6. Lower jerk or square corner velocity

Jerk (Marlin) or square corner velocity (Klipper) sets how fast the head can change direction without slowing down. A high value means sharp, sudden turns. Lowering it rounds those turns off slightly and reduces the wobble. Change it in small steps; too low and corners can bulge from extra time spent there.

## 7. Slow the outer wall

If you only need one quick fix for a single print, slow the outer wall. Ringing shows on the outside surface, so slowing just that line hides it with little extra print time.

## 8. Reduce moving mass

On bed-slinger printers, a heavy bed (thick glass, magnets and spring steel stacked) or a big print in progress swings more. On any printer, a heavy print head or added accessories adds mass. Lighter parts ring less. You can't change much on most consumer printers, but avoid stacking extra plates or mounting accessories on moving parts.

## Printers built to limit ringing

Rigid CoreXY frames, fast motors and built-in calibration do much of this work for you. These three are popular picks, with prices from the official US stores on 27 December 2026.

### Snapmaker U1

{{product: snapmaker-u1}}

The U1 is a four-toolhead CoreXY printer with an all-metal frame. Snapmaker says its input shaping uses a precision accelerometer to compensate for resonance during fast moves, and lists up to 500 mm/s and 20,000 mm/s² acceleration with a 270 mm cube build volume. It's $699 at Snapmaker's US store (list $999).

### Creality K2 Combo

{{product: creality-k2-combo}}

The K2 Combo is an enclosed CoreXY printer with the CFS multi-color system. Creality lists step-servo motors, up to 600 mm/s with 20,000 mm/s² acceleration, a 260 mm cube build volume and automatic calibrations from its boot-up guide. It's $499 at Creality's store; the product page opens on the K2 without CFS ($369), so pick the Combo option.

### Flashforge AD5X

{{product: flashforge-ad5x}}

The AD5X is a compact four-color CoreXY printer. Flashforge lists 600 mm/s, 20,000 mm/s² acceleration, one-click auto leveling and a 220 mm cube build volume. It's $359 at Flashforge's store (list $499). If you see ringing at full speed, the outer-wall acceleration fix above is the first thing to try.

**Comparing multicolor printers?** See [Snapmaker U1 vs Bambu Lab P1S](/en/compare/snapmaker-u1-vs-bambu-lab-p1s/) and [Bambu Lab H3C vs Snapmaker U1](/en/compare/bambu-lab-h3c-vs-snapmaker-u1/).

## FAQ

### What causes ringing in 3D prints?

Vibrations from the print head or bed after sudden changes of direction. Loose belts, a wobbly frame, high acceleration and heavy moving parts make it worse.

### Is ghosting the same as ringing?

Yes. Ghosting, ringing, echoing and rippling all describe the same faint copies of corners and features along a wall.

### Does input shaping remove ringing completely?

It removes most of it on a well-built printer. You may still need tight belts and a sensible outer-wall acceleration for the cleanest surfaces.

### Can filament cause ringing?

Not directly. Ringing is mechanical. Wet or poor filament causes other surface problems like stringing, blobs or rough walls.

### Will slowing down always fix ringing?

Lowering acceleration helps more than lowering top speed. A printer can move fast on straight lines and still print clean corners if acceleration and jerk are under control.

### Do I need to re-run input shaping after moving my printer?

Yes. A different table or surface changes how the printer vibrates, so re-run the calibration.
