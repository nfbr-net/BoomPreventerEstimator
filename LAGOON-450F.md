# Lagoon 450F reference boat

[Open the example](https://nfbr.net/boom-preventer/#lagoon450f) · [Compare with Platino](https://nfbr.net/boom-preventer/platino.html) · [Print the blank worksheet](https://nfbr.net/boom-preventer/worksheet.pdf?v=032)

**No dimensions were measured aboard a boat for this preset.** It illustrates how lead geometry affects tension. Verify your own rig, including the exact fitting, backing and approved load directions. No fitting shown here is endorsed for use as a preventer.

## Published dimensions

The [Lagoon 450F owner's manual, PDF page 13](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=13) gives overall length 13.96 m and beam 7.87 m. The [sail plan, PDF page 34](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=34) gives 82.5 m² for the standard main and 85 m² for the optional square top. Select the sail that is actually fitted.

Rig dimensions in metres are I 17.746, J 4.698, P 17.653 and E 6.630. [E starts at the aft face of the mast](https://www.uksailmakers.com/encyclopedia/rig-dimensions/). Boom readings start at the gooseneck pin. J approximates the horizontal distance to the forward reference mark. Check the actual tack pin and its height before using tape triangulation.

## Estimates from the drawings

For reproducibility the manual used has SHA-256 `D274776195B8538696CFF232304F2808F1C5C9FFE72D6CC1F7C4140C8FFA7FD4`. Page numbers count from the cover. Crop rectangles are PyMuPDF points from the top left. Pixel picks below are approximate positions within each rendered crop. A few pixels change the result by several centimetres. Uncertainty in identifying fittings or hidden pivots can be much larger. These are illustrative drawings with no stated survey tolerance.

### [Deck plan, PDF page 22](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=22)

Crop (144,96,340,420) at 3.5 pixels per point. Bow to stern runs from y 66 to 1091, giving 73.4 pixels/m. Beam runs from x 36 to 626, giving 75.0 pixels/m. Divide y minus 433 by 73.4 for distance aft of the mast front. Divide the distance from x 331 by 75 for distance off centre. Negative fore-and-aft numbers mean forward.

| Candidate point | Pixel x, y | Aft (m) | Off centre (m) |
|---|---|---:|---:|
| Stern | centre, 1091 | 9.0 | 0 |
| Traveller centre | centre, 965 | 7.25 | 0 |
| Chainplate | 54, 655 | 3.0 | 3.7 |
| Midships cleat | 43, 575 | 1.95 | 3.8 |
| Forward cleat | 98, 143 | -3.95 | 3.1 |
| Possible return winch | 473, 718 | 3.9 | 1.9 |

Fitting identities are tentative. The model mirrors side distances. The visible track spans roughly x 192 to 473, about 3.75 m. Allowing an assumed 0.22 m at each end gives about 3.3 m usable travel, split evenly. Check where the pivot actually stops.

### [Side view, PDF page 34](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=34)

Crop (145,370,413,502) at 4 pixels per point. Hull ends x 45 and 965 give 65.9 pixels/m. Bow is right. The mast front at deck level is near (645,249). Heights are positive upwards.

| Feature | Drawing reference | Estimate (m) |
|---|---|---|
| Gooseneck vicinity | 604,134 | 0.6 aft of mast front, 1.75 above zero |
| Boom end | 149,119 | 6.9 from the gooseneck pivot, rising 0.2 |
| Full sail clew | x 170 | 6.5 from the gooseneck pivot |
| Effective sheet station | x 190, inferred near traveller | 6.3 from the gooseneck pivot |
| Side deck | y 315 | -1.0 relative to zero |
| Roof | y 225 | +0.35 relative to zero |

The gooseneck pivot itself is unresolved. The [mainsheet detail, PDF page 38](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=38) shows two strops. The single effective station is a low-confidence estimate. This model cannot resolve how the two strops share load.

## Assumptions and calculated readings

The example assumes a new 12 mm polyester double braid with a bowline at the boom and a return through a turning block at the midships cleat to a cockpit winch. These are hypothetical choices. See the [rope strength notes](ROPE-STRENGTH.md).

The example places the preventer 6 m from the gooseneck pivot and the tip 4.5 m off centre. The car is at the boom-side stop. Assumed heights include 0.05 m for the track and deck fittings, 0.15 m from track to pivot, and 0.15 m for the winch lead above its base. Check rope, rig, wind, reef and operating settings separately. The shroud check starts off. No clearance is implied.

The straight spans are calculated from the original coordinates using three-dimensional distances. They are starting examples. Remeasure them after moving the boom, car or attachment. Deck offsets keep the fittings fixed when comparing boom positions.

The Platino page subtracts the 0.6 m pin setback from mast-based coordinates. Its centre and forward leads use the same initial geometry as the estimator. The study compares the tension needed to resist a common turning moment. The historical plan-view angles, illustrative Lagoon leads and dynamic estimator answer different questions. These curves cannot reconstruct accident loads or establish a safe wind speed.

## Measured aboard

Only use **Mark measured** after checking a value aboard. A typed change alone remains unverified. Saved setups carry these confirmations, including shared links. Recheck any inherited readings against your own boat.

## Midships cleat and cockpit winch

The Lagoon 450F example uses the midships cleat as the turning point. The forward cleat remains available for comparison. The displayed cleat load combines the pulls towards the boom and the winch, assuming equal tension in both sections. The 25% warning applies to line tension. Enter the cleat and block working limits separately. Remaining assembly strength is unknown without matching data for the winch return. Verify the suitability of the cleat and supporting structure with a qualified marine rigger.

## Reef measurements

The [450F sail plan](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=34) shows full sail areas and rig dimensions. It gives no positions for individual reef eyes. The [running rigging table](https://titarosa.com/bmdoc/14668711006300089_USER_MANUAL_Lagoon_450F.pdf#page=37) specifies rope lengths and diameters. Those lengths include the route through the rig.

An [earlier Lagoon 450 manual, page 14](https://www.manualslib.com/manual/814017/Lagoon-Lagoon-450.html?page=14) gives these remaining areas in m².

| Full main | Reef 1 | Reef 2 | Reef 3 |
|---:|---:|---:|---:|
| 79 | 63 | 47 | 30 |
| 81 | 65 | 49 | 31 |

The estimator keeps those figures separate from the 82.5 and 85 m² reference sails. Area alone cannot establish the position of each reef eye. Obtain the dimensioned reef plan from the sailmaker or check the fitted sail. Measure each tack rise along the luff from the original tack. Record the reefed clew position along the underside of the boom from directly below the gooseneck pivot. Enter known areas under **Reefed areas** if available. The clew position is still required for the force estimate.
