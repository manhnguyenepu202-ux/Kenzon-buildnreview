---
title: How to 3D scan a person: heads, busts and full bodies with a handheld scanner (2026 guide)
strapline: People move, blink and breathe, which makes them harder to scan than a vase. Here is how to set up, which scanning mode to use, how to move around someone, and how to turn the scan into a printable bust.
description: How to 3D scan a person step by step. Choose a scanner that handles skin and hair, set up light and space, pose the subject, scan a head, bust or full body, fix holes and hair, and prepare the model for 3D printing, with tips on consent and common mistakes.
date: 2026-12-26
topic: How-to
cover: einstar-2
related: einstar-2, einstar-vega, revopoint-pop-3-plus, revopoint-miraco
---

*Affiliate note: BuildNReview may earn a commission if you buy through links on this page, at no extra cost to you. We haven't tested these scanners hands-on. The method below is general guidance for handheld structured-light scanners; each maker's manual and software guide come first. Prices come from the brands' official US stores, checked on 26 December 2026.*

**How do you 3D scan a person?** Use a handheld scanner with an **infrared or body-scanning mode**, sit the subject on a stool in soft, even light, and ask them to fix their eyes on one point and keep still. Start at the face, move slowly around the head at the distance the scanner software shows as ideal, then sweep the top of the head, under the chin and behind the ears. For a full body, have them stand with arms slightly away from the body and scan top to bottom in overlapping bands. Process the scan into a watertight mesh, smooth the hair, cut a flat base, and the model is ready to print as a bust or figurine.

> **Quick answer**
> - **Best scanner type:** infrared structured light handles skin and hair better than most blue-laser modes, and is eye-safe for faces according to the makers
> - **Setup:** soft, even light, a plain background, a swivel stool, and room to walk all the way round
> - **Subject:** sit still, eyes on a fixed point, hair tied or capped, no shiny jewellery
> - **Scan time:** aim for 1 to 3 minutes for a head; the longer it takes, the more they move
> - **Printing:** a bust of 10 to 15 cm prints well on most FDM and resin printers

## Why scanning people is harder than scanning objects

A teapot does not breathe. People sway slightly, blink, swallow and get tired holding a pose, and every small movement shifts the surface between frames. Hair is fine, dark and partly transparent to scanners, eyes are glossy, and skin is slightly translucent. Good results come from three things: a scanner and mode designed for bodies, a fast scan, and a subject who is comfortable and still.

If you have never scanned anything, start with our [step-by-step guide to 3D scanning and printing an object](/en/blog/how-to-3d-scan-and-print-an-object/) on a mug or shoe, then come back to people.

## Choose the right scanner and mode

| Feature | Why it matters for people |
|---|---|
| Infrared light or a body mode | Eye-comfortable light and better capture of skin and hair |
| Large field of view and working distance | Covers a whole head or torso per frame, so fewer frames and less movement |
| Fast frame rate | Shorter scan, fewer motion errors |
| Colour texture camera | Skin tone and eye colour for a colour model or a painted print |
| Wireless or standalone use | Walking round a person with a cable is awkward |
| Feature or geometry tracking (no markers) | You cannot stick tracking markers all over a face |

Laser-line modes are excellent for mechanical parts but often need markers and are not the mode makers recommend for faces. Check the manual: most scanners that support people say which mode to use and whether it is eye-safe. Our [guide to choosing a 3D scanner](/en/blog/how-to-choose-a-3d-scanner/) explains the technologies in more detail.

## What you need

- A handheld 3D scanner with a body or infrared mode and its software
- A computer that meets the software's requirements (unless the scanner processes on board)
- A swivel stool or office chair without a high back
- Soft, even light: daylight near a window or two lamps with diffusers, no strong sun
- A plain, matte background a metre or more behind the subject
- A hair tie, a thin swim cap or a light dusting of dry shampoo for very dark or shiny hair
- Optional: a second person to turn the chair slowly while you hold the scanner steady

## Step 1: Prepare the person

1. **Explain what will happen** and how long it takes. A relaxed subject moves less.
2. **Tie long hair back** or into a bun. Loose strands become a spiky mess. Very dark, glossy hair scans better with a little dry shampoo or a matte cap.
3. **Remove glasses, earrings and shiny jewellery.** Reflective surfaces confuse the scanner.
4. **Choose matte clothing** in mid tones for a bust. Black velvet and shiny sports fabrics are the hardest.
5. **Pick an expression they can hold**: a relaxed, closed-mouth face works best. Big smiles are hard to hold for two minutes.
6. **Give them a fixed point to look at**, such as a sticker on the wall at eye level. Eyes still blink, which is fine; the software averages frames.

## Step 2: Set up the scanner

1. Calibrate the scanner if the maker recommends it before a session.
2. Choose the **body, portrait or infrared mode** and a resolution suited to a head; very high resolution slows the scan.
3. Set exposure for skin: most software shows a preview, with too-bright areas flagged. Aim for an even image with no flagged highlights.
4. Turn on colour texture capture if you want a coloured model.

## Step 3: Scan a head and bust

1. Stand about at the distance the software shows as ideal (a distance bar or colour indicator usually guides you).
2. **Start at the face**, the most important area, while the subject is fresh.
3. Move slowly in an arc to one ear, back across the face and round to the other ear. Keep the scanner pointed at the centre of the head.
4. Walk behind (or have your helper turn the chair slowly) and cover the back of the head.
5. Sweep the **top of the head** from above, then the **underside of the chin and jaw** from below. These are the most common gaps.
6. Add the neck and shoulders down to the chest for a bust.
7. Watch the live preview for holes and fill them before you stop.

Two minutes is a good target. If the scan loses tracking, go back to an area that is already captured and move slowly until it locks on again.

## Step 4: Scan a full body

1. Ask the person to stand with feet slightly apart and arms 10 to 20 cm away from the body. An A-pose is easier to hold than a T-pose.
2. Use the largest working distance or "large object" mode your scanner supports.
3. Scan in **horizontal bands from head to feet**, each overlapping the one above by about a third.
4. Get low for the inside of the legs and under the arms; these areas are always the hardest.
5. Keep the whole scan under about five minutes. If they need to move, finish the current band and let them rest; you can scan a second session and align the two.

Standalone, battery-powered scanners are easiest here because you can walk round a standing person with no cable trailing behind you.

## Step 5: Process the scan

1. **Remove the background and floor** with the software's selection tools.
2. **Run global optimisation or registration**, which aligns all frames. This is where slight movement shows up as doubled edges; if it is bad, rescan that area.
3. **Mesh the point cloud** with watertight or "fill holes" enabled.
4. **Smooth the hair** lightly. Most software has a smoothing brush; avoid smoothing the face, or it looks like wax.
5. **Apply colour texture** if you captured it.
6. **Export** as STL or 3MF for printing, or OBJ/PLY with texture for colour use.

## Step 6: Turn the scan into a printable bust

1. Import into a mesh editor such as Blender or Meshmixer, or the scanner software's own edit tools.
2. Cut a flat plane under the chest or neck to make a base.
3. Check the mesh is watertight (manifold) and repair if needed.
4. Hollow the model if printing in resin, adding drain holes.
5. Scale to the size you want. A 10 to 15 cm bust prints well; resin gives the finest facial detail (see our guide to [printing miniatures with resin](/en/blog/how-to-3d-print-miniatures-with-resin/)), FDM works for larger busts with a 0.2 mm layer height.

## Common problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| Double nose or ears | Person moved between frames | Scan faster, give a fixed gaze point, rescan the face first |
| Holes on top of the head | Missed angle or dark hair | Sweep from above; matte the hair |
| Spiky hair | Loose strands | Tie hair back, smooth in software |
| Missing chin underside | Scanner not held low enough | Sweep up from chest height |
| Tracking keeps dropping | Too fast or too far | Slow down; follow the distance indicator |
| Shiny forehead looks rough | Oily skin reflects light | A little translucent powder |

## Consent and privacy

A 3D scan is a detailed copy of someone's face and body. Always ask before scanning anyone, explain what you will make and who will see it, and get a parent's agreement for children. Delete scans the person asks you to remove, and do not share or sell someone's likeness without their permission.

## Scanners that handle people well

These four list people or body scanning among their uses and were in stock on their official US stores when we checked on 26 December 2026.

### EINSTAR 2

{{product: einstar-2}}

A desk-and-studio scanner that combines blue laser lines for parts with an **infrared projector for people and larger objects**, according to EINSTAR, and it runs on the same StarVision software as the rest of the EINSTAR range. A sensible all-round choice if you scan busts as well as printer parts. EINSTAR listed it at $1,249 on 26 December 2026.

### EINSTAR VEGA

{{product: einstar-vega}}

A **standalone, battery-powered** scanner with its own screen, which makes walking round a standing person much easier. It has an HD mode for detail and a Fast mode for big objects. EINSTAR listed it at $1,999 on 26 December 2026.

### Revopoint POP 3 Plus

{{product: revopoint-pop-3-plus}}

The budget way into head and bust scanning: a dual-camera infrared scanner that works over USB or Wi-Fi, with a One-click Edit tool that turns a scan into a printable model, according to Revopoint. Colour texture is its weak spot, which matters less if you paint the print. Revopoint listed it at $557 on 26 December 2026.

### Revopoint MIRACO

{{product: revopoint-miraco}}

A standalone scanner with a 6-inch touchscreen and onboard processing, with Near and Far modes for objects from small parts up to about 4 m, so a full body is within range. Revopoint listed it at $1,424 on 26 December 2026.

**Shopping for a scanner?** Start with [the best 3D scanners](/en/best/best-3d-scanners/) or, if money is tight, [the best budget 3D scanners](/en/best/best-budget-3d-scanners/).

## FAQ

**What is the best way to 3D scan a person at home?**
Use a handheld scanner with an infrared or body mode, seat the person on a swivel stool in soft light, and scan the head in one to three minutes, starting with the face.

**Can I 3D scan a person with my phone?**
Phone photogrammetry and LiDAR apps can capture a rough head or body, but detail is much lower than a dedicated scanner, and the subject has to stay still for longer. They are fine for a first try.

**Is it safe to 3D scan someone's face?**
Makers of infrared structured-light scanners describe their light as eye-safe, but check your scanner's manual and avoid shining laser-line modes into anyone's eyes.

**How long does it take to 3D scan a person?**
A head takes about one to three minutes of scanning, a full body three to five. Processing takes longer, from a few minutes to half an hour depending on the computer and resolution.

**Why does hair scan so badly?**
Hair is fine, dark and partly transparent, so the scanner sees little surface. Tie it back, use a matte cap or dry shampoo, and smooth the result in software.

**What size should I print a 3D scanned bust?**
Ten to fifteen centimetres tall is a good start. Smaller busts lose facial detail on FDM printers; resin printers hold detail better at small sizes.
