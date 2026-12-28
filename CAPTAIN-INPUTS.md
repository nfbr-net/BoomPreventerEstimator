# What can a captain reasonably supply?

The normal workflow uses observations, tape measurements, boat records and chosen scenarios. A captain cannot be expected to know structural capacities, dynamic rope behaviour, exact mass distribution or aerodynamic coefficients by inspection. Keep the example calculations separate from verified boat data. Every populated field can contain an example, including in a restored setup.

## 1. Ask questions

| Inputs | Source | How to answer |
|---|---|---|
| Hull, units and boom side | Observation | Select the hull type and the side the boom is on before the catch. |
| Gybe or slatting | Observation or scenario | A gybe backs the main. Slatting in swell assumes two opposing lines already under tension. |
| Mast support and shroud check | Rig plan | Use the three-point calculation only with the actual shroud endpoints. Choose Other or unknown to skip the clearance check. |
| Deck attachment and winch return | Observation | Choose the first point where the preventer turns or ends. Add only the extra fittings you plan to compare. Select the return only if it continues under tension to the winch. |
| Line construction, product and diameter | Label, invoice or manufacturer | A cover alone does not identify the core. Product curves are examples. Never infer working load from nominal size. |
| Mainsheet type, mounting surface, traveller position, loaded leg and boom location method | Observation | Select a single sheet, track, bridle or pair. Only one leg of twin sheets is treated as loaded for roll. If both matter, that calculation is incomplete. |
| Reef count, sail set and lazybag | Observation or scenario | Include only reefs to compare. Choose the sail set for the diagrams. Bag weight and windage are estimated. |
| Snubber type and vang | Observation | Distinguish rope sections from elastic devices. A slack topping lift is assumed. |
| Spar material and build, sail material | Boat records or estimate | Construction class is a comparison assumption. If cloth is unknown the fallback uses polyester properties. Do not treat those weights as measured. |
| Load source, known engagement energy, mass method, calculation method and wind-direction presets | Specialist overrides | Leave closed for routine comparisons. The three backed-sail angles are sensitivity cases. They do not require the skipper to measure an angle. |

## 2. Make key measurements

Use records or measurements taken in safe conditions. Never create a gybe, load-test a fitting, climb the rig or work near a moving boom to fill a field.

| Inputs | Source | How to answer |
|---|---|---|
| Boom length, clew and attachment positions | Tape | Start directly below the pin centre. Measure along the underside to the tip, clew projection, mainsheet and preventer separately. |
| Prevented span or tip offset | Tape | Keep boom pitch unchanged. With the boom secured out, measure straight from the same pivot to the same underside point. Alternatively measure the tip's horizontal distance from centreline. |
| Preventer span | Tape | Measure straight from the boom underside at the preventer station to the tie-off or turning point. Exclude the winch return. |
| Pin distance | Tape | Measure from the gooseneck pin centre to that same deck point. |
| Preventer drop | Level and tape | Measure the vertical height difference from the preventer station to that same point. The model chooses the position that resists inward swing. Check it in all three views. If uncertain, switch to the deck survey. |
| Vertical gap | Tape and level | With the rig secured and unloaded, measure vertically from the car pivot to the boom underside at the mainsheet station. If starting at the track top, also measure up to the pivot pin centre. The calculator subtracts that rise once. Transfer heights with a level if the points cannot line up. |
| Usable traveller width and car position | Tape | Measure between pivot positions at both stops, or each reach from centreline. Measure a custom position from the port stop. |
| Fixed block, port and starboard lower blocks, bridle, track and car | Tape and level | If two positions fit, check the boom side of the pin-to-block line. Measure fore-and-aft from the mast front, across from centreline, elevation from A and local block height as prompted. |
| Survey type, pin setback, forward reference | Tape | A is the mast front at deck level. B is the gooseneck pin centre. C is the chosen forward centreline mark. Pin setback includes mast depth and bracket. |
| A–B, A–C and B–C, pin height, forward offset and elevation, reference paths | Tape and level | Use straight distances. If obstructed, select the blocked path and supply the indicated level or horizontal offset. |
| LOA, beam, mast front to stern | Plans or tape | Use the boat dimensions. The stern distance locates the hull outline. |
| Tip height method, deck height, tip height and tip rise or drop | Tape and transferred level | Use local heights relative to A. Over water compare the boom underside at the tip and pin. |
| Full area, reef clews, reef tack heights and supplied reef areas | Sail plan, invoice or tape | Use mainsail area alone. Heights are cumulative from the unreefed tack. Use supplied areas when available. |
| Shroud upper height, aft and sideways offsets | Rig drawing | Use the upper end of the straight section passing the boom. Do not substitute mast height when a spreader changes the line. |
| Maximum operating offset | Existing clearance record | Zero leaves the practical clearance unchecked. Do not bring the sail into contact to find this number. |
| Mast and forward mark elevations, local deck, second-mark spacing | Tape and level | A plumb pair of marks must be vertically aligned even if the mast is raked. |
| Chainplate, centre cleat, forward cleat, other fitting and winch | Tape and level | For each used fitting select the accessible paths. Record side, straight distances from reference points, raised-target height, transferred elevation, or fore-and-aft and sideways offsets. For two-mark height use the upper tape distance. Check one consistent bearing point. Unmeasured routes still contain examples. |
| Extra loaded rope and nylon length | Tape or line markings | Exclude loose tail. Include only extra tensioned length beyond the computed legs. The nylon section replaces part of the path. |
| Nylon construction and size, device type, rope diameter, length and wraps | Observation and supplier identification | Check exact model, braid, size and wrap count. Dimensions alone cannot establish extension. |
| Custom elongation, reference load, device travel, test load and maximum travel | Supplier or test records | These are conditional technical inputs. If unavailable, the device or rope response is unknown. Do not invent values or test under load. |
| Line working and installed breaking loads, boom fitting, hardware, snubber, block, winch and each deck attachment | Verified records only | Leave unknown ratings at zero. Check load direction, terminations and support structure. A cleat catalogue alone cannot verify the deck beneath it. The block and deck see the resultant of both legs. |

## 3. Calculate and display

| Inputs | Source | How to answer |
|---|---|---|
| Full-main and individual reef apparent speeds | Instruments or scenario | Use apparent wind speed (AWS) in knots. Set independent comparisons, not assumed reefing thresholds. |
| True wind speed (TWS), speed before and after slowing | Instruments or scenario | Optional direct run only. Use boat and wind speeds in the same reference frame. During a turn the direction and magnitude change together. |
| Boom travel before the preventer tightens | Scenario | Use zero if taut. Otherwise compare plausible straight tip displacements. This is often uncertain. |
| Roll observation method, image dimensions, deck difference and period | Existing footage or motion record | Use matching points across the beam at maximum roll or a level, forward-facing camera fixed to the boat without stabilisation. Measure the horizon change across the full frame. Time a complete return to the same side. |
| Mast-front deck height above water | Plans or dockside measurement | Approximate vertical distance from A to the waterline. The roll axis is an assumption. |
| Initial tension | Calibrated load display | Zero means unknown. Never estimate from how tight the rope feels. |
| Mainsheet parts, loaded return and size | Observation and line records | Count parallel parts and include the tensioned run beyond the blocks. The assumed sheet is polyester double braid. |
| Slack-line tip travel and elapsed time | Existing video only | This separate advanced case needs one short interval ending at the catch. It does not describe the normal opposed-line case. |
| Vang eye, base position and local height | Tape | Relevant only for the optional vertical check. Actual vang pull requires a reading. Zero omits that force. |
| Tip change, turning moment, force coefficient, effective arm, tip speed and engagement energy | Specialist assumptions | A captain cannot ordinarily know these. The default arm is an example. Check sensitivity before interpreting an unfamiliar rig. Reef arms scale with clew position. |
| Section areas, material density, masses by third, extra hardware mass and position | Builder or measured records | The normal workflow estimates the spar. Detailed overrides require section drawings, weights or records. |
| Fabric weight, battens and trim | Sailmaker or measured records | Zero cloth override uses the estimate for supported materials. The other-cloth choice needs supplied data. |
| Graph range, cursor, breaking references and time scrubber | Display controls | These inspect calculated scenarios. They do not alter boat measurements or certify equipment. |

## Limit of the review

An observable dimension is not automatically safe to measure at sea. A result from placeholder data describes the example only. Independent limits, wind angles, roll response and rig stiffness remain uncertain even after the geometry has been checked.
