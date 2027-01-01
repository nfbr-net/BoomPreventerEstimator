# Boom Preventer Estimator

[Open the estimator](https://nfbr.net/boom-preventer/) or download index.html and open it locally. No server, build step or dependencies are required. The app saves complete inputs and the current step in local browser storage. Save file downloads a JSON backup. Copy setup link embeds all values in a URL fragment. Anyone with the link can read them. Shared setups update their own URL as you edit and leave the ordinary local setup untouched. Copy the revised link before closing the tab.

**Experimental engineering model.** New sessions use onboard readings with example load inputs. No full-scale load validation has been performed. Do not select equipment or assess a safe wind limit from these estimates. Consult a qualified marine rigger.

**Preventer failure can cause serious injury or death.** This experimental catamaran estimator is for comparison only. Never rely on it for engineering, equipment selection, installation, operation or safe wind limits. Actual loads can be much higher. Have a qualified marine rigger review the entire load path.

## Taking readings aboard

Open **Measure** for the [short sheet](index.html#onboard). If you already have a saved setup, choose **Open short sheet** to try the readings in a separate tab. [Print one page](worksheet.pdf) and write down the distances in the same order. Only measure with a secure boom and unloaded lines.

1. Enter length overall from bow to stern, then beam across both hulls. The onboard setup uses 61 ft (18.5928 m) overall and 8.7 m beam.
2. Start directly below the centre of the gooseneck pin. Read along the boom to each fitting and sail corner. The back corner is the clew. The tack is at the mast.
3. The mast line runs across both hulls through the forward face of the mast. Measure straight forward or aft from that line, parallel to the centreline. The traveller car distance is measured to its pivot, never diagonally from the mast. Measure the shroud foot inboard from the outer hull edge.
4. Measure the gooseneck pin height and the drop to the lower deck from the deck at the mast front. Measure the preventer loop and car pivot heights from the lower deck.

Both distances start at the same mast line. The midships cleat is 1.80 m aft on the outer hull edge. The shroud foot is 3.30 m aft and 0.35 m inboard. The preventer block is at the shroud foot, modelled at deck level. The curved traveller follows the arc of the mainsheet fitting about the gooseneck. Measure usable width straight across the boat between the car pivot positions at the stops. For straight tracks, choose alignment at centre or halfway from centre to the nearer stop. Both are estimates. Use the full survey to enter the actual distance aft from the mast line. With the boom out, the sketch assumes that attachment is over the outer edge, the car is at the same-side stop and the strop lies on the boom line. The reef readings locate the back corners only.

### Missing sail measurements

Open **Mainsail and reefs** to see the estimates. Choose **Edit sail area or reef heights** to replace them. The default triangle has a front edge (luff) three times the length of the foot. Change **Estimated luff ÷ foot** for another shape. A blank full area uses half the foot times the estimated luff. Each blank reef rise uses the ratio times the difference between the full and reefed clew distances. Enter each known rise from the original tack, or choose **Use sailmaker areas** for the remaining areas.

These estimates assume a straight leech and parallel reef rows. Small differences in clew position can give misleading reef heights, especially on a square-top sail. Check the sail plan before comparing loads.

The short sheet models only the straight leg to the deck block. The forestay pin defaults to 5% of overall length aft of the bow. Enter the actual distance to override it, including zero for a pin at the bow. Clear the field to restore 5%. The distance from mast line to stern is overall length minus the bow-to-pin distance and the pin-to-mast-line distance. Rope and wind are examples. For a winch return, other boom positions or a clearance check, select **Full survey**. Changing the geometry in the full survey switches to detailed inputs. Use **Show tape** for the endpoints or [print the detailed survey](survey.pdf). The detailed instructions follow below.

[Open the Lagoon 450F reference](https://nfbr.net/boom-preventer/#lagoon450f) or [review the sources and drawing scales](LAGOON-450F.md). This example has no onboard readings.

## Platino and amidships preventers

[Open the separate case study](https://nfbr.net/boom-preventer/platino.html). For offline use keep platino.html beside index.html. Open **Platino study** in the estimator to include the starting positions of the selected fittings. The link puts the geometry and unit choice in a URL fragment. The study does not edit your setup.

The [Maritime NZ investigation](https://safety4sea.com/wp-content/uploads/2018/07/Maritime-NZ-Platino-Accident-Final-Report-2018_07.pdf#page=29) describes the extension line and rail eye failures. Figures 7–8 compare the angles of the actual and hypothetical forward leads in plan. The [Cruising Club of America comparison](https://cruisingclub.org/article/preventer-compare) also considers midships arrangements and boom bending.

The study varies deck position and boom attachment independently. A steady 100 kg sideways force at 4 m supplies the same turning moment in both examples. Each 3D rope resists that moment through its horizontal component across the boom. The comparison excludes dynamic loads, bending, heel and motion. It cannot reconstruct the accident loads or certify a fitting.

## Safety and limitations

Actual loads may exceed the displayed estimates. The rating comparisons provide no safety factor or certification. A plotted chainplate, cleat or other attachment may be unsuitable. A qualified marine rigger should review all components and their supporting structure. Stay clear of loaded lines and the boom. Never induce a gybe to take measurements.

The model excludes heel, wave impacts, component failure and further impacts after slack. Aerodynamic forces, mass distribution and line stiffness are approximations. The vertical sensitivity calculation cannot predict boom height. Check all saved and example inputs. The software is provided as is, without warranty, under the [MIT licence](LICENSE).

[Captain’s input guide](CAPTAIN-INPUTS.md) covers the full form, including optional records and specialist overrides.

## Measuring a boat

1. **Ask questions.** Choose the primary deck fitting and whether the line returns to a winch. Add only the other fittings you intend to compare. A shroud clearance check can require a chainplate position even when the preventer goes elsewhere.
2. **Make key measurements.** Secure the boom with both lines unloaded. Use one boom position and pitch for all spans.
   - Start directly below the gooseneck pin and measure along the boom underside to the tip, full clew, mainsheet and preventer. Ignore bail and strap offsets.
   - Measure straight from the lower mainsheet pivot to the boom underside at the mainsheet station. A horizontal tip offset is an alternative.
   - For each selected route measure from the deck tie-off or turning point to the underside at the preventer station, then to the gooseneck pin centre. Transfer the vertical drop from that station to the fitting with a level. Exclude the winch leg.
   - Measure the vertical gap at the mainsheet and the position of the lower attachment. Enter mast and hull references, tip rise and any winch position. Use offsets or the deck survey for blocked paths. Finish with sail, reef, line and rating data.
3. **Estimate loads.** Enter the assumed yaw moment or specify wind, effective coefficient, sail area and horizontal force arm. Compare routes in the table and visually verify the projections. The return route assumes a single frictionless turn and a straight line to the winch. Check clearances separately.

## Locating a fitting from the boom

The boom underside at the gooseneck station is modelled at the gooseneck pin height. Let R be horizontal reach to the preventer station, h its rise from the gooseneck pin, D the vertical drop to the fitting, B the gooseneck tape and S the station tape. The squared horizontal radii are B² − (h − D)² and S² − D². Their difference plus R², divided by 2R, gives the fitting coordinate along the horizontal boom direction. Subtract its square from the first squared radius and take the square root for the perpendicular distance. Rotate into boat coordinates using the boom bearing found from the mainsheet or tip offset.

Two reflected positions normally fit. The model assumes the lead resisting inward swing. Confirm the plotted side and fore-and-aft position. Use an independent deck survey if the lead is uncertain or almost aligned. A change of boom position requires fresh spans. A deck survey keeps the fitting fixed across different boom positions.

Older setups keep their original survey and stored measurements. Select any extra routes again to include them in comparisons. The Lagoon example compares the forward and midships cleats with the shroud check off. Enable that check when rig measurements are available.

## Model

See **Method** in the app for equations and boundaries. For steady holding, the preventer alone balances the assumed yaw moment. The lever arm comes from the vertical component of a cross product. The turning load includes both rope legs at equal tension. The initial holding force uses the measured geometry. A second calculation rotates the boom from zero preload until tension times the changing lever arm balances the prescribed moment, where possible. The constant-moment arrest calculation follows a rotating boom and an elastic line with no preload. It stops reporting loads when no arrest is found within the model or snubber travel is exceeded. A dash indicates an unavailable value. Select a row for its warning.

The [NASA force equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/) explains the coefficient approach. [Harken](https://gallery.harken.com/gallery/49fdd822-a6f4-4953-a4be-b696514cccec.pdf) illustrates turning loads. The [MAIB CV21 investigation](https://assets.publishing.service.gov.uk/media/58ee0b5040f0b606e7000166/MAIBInvReport07_2017.pdf) describes hazards of an accidental gybe. These references do not validate the example inputs or the estimator.

## Rope, snubbers and component limits

New examples use 12 mm polyester double braid. Older setups keep their custom stretch and reference load. For custom line the diameter identifies the tested rope. Enter new stretch data when changing its size.

- [XLS3 polyester](https://www.samsonrope.com/recreational-marine/xls3) and [MLX3 performance line](https://www.samsonrope.com/recreational-marine/mlx3) use diameter-specific [axial stiffness](https://www.samsonrope.com/resources/recreational-marine/elastic-stiffness). Extension equals force times loaded length divided by EA.
- [Pro-Set-3 three-strand nylon](https://www.samsonrope.com/utility/pro-set-3), [Super Strong double-braid nylon](https://www.samsonrope.com/commercial-fishing/super-strong) and [AmSteel-Blue](https://www.samsonrope.com/defense/amsteel--blue) use straight segments from zero through the published elongations at 10%, 20% and 30% of average breaking force. The last slope is extrapolated above that range. All presets approximate elastic response under shock.
- A nylon section replaces part of the loaded path. A wrapped device adds travel beyond the bare line stretch. Enter added travel at a known tension and the travel limit for the exact device, length, rope diameter and wrap count. The dimensions identify the test setup. Changing them requires updating the test data.
- Both elements carry equal tension. The solver adds their extensions, inverts the resulting curve for tension and integrates force over extension for stored energy. The rebound model assumes full elastic recovery and excludes device damping.
- Compare line tension with ratings along the line and the resultant of both legs with the turning block and its deck attachment. The model samples the turn over 128 increments to first arrest or steady balance. Ratings of zero are unknown. Reaching a reference flags the scenario. The simulation assumes components remain intact. [Manufacturer warnings](https://www.samsonrope.com/warning-statement) apply even when no limit is flagged.

## Development

Run node test.cjs with Node.js 22 or newer. The checks exercise the embedded model and SVG generation. Publish only index.html with its licence notice. Report issues with a sanitised setup and the expected result.

[MIT licence](LICENSE)

## Units, mass and energy

Loads, tension, stiffness and ratings display in kg (kilogram-force) or lb (pound-force). Moments use kg·m or lb·ft. Energy stays in J or ft·lb. Boom and sail mass use the usual mass units. The conversions use [standard gravity and pound conversions from NIST](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8). The Metric / US switch keeps the underlying values. In US mode enter tape distances as decimal feet or feet and inches (6′ 2 1/2″). For custom rope diameter use inches (1/2). Product menus use nominal inch designations. Displayed distances round to 1/64 inch. Input and saved data use metric internally with wind in knots. US cloth weight uses actual square yards, distinct from the sailmaker ounce.

Choose sudden load and estimated energy to include motion. The boom can use three measured masses, three net material areas and density, or an illustrative material and construction preset. The preset uses 35.28 kg at 6 m for cruising aluminium, based on the [Seldén B200 section weight](https://support.seldenmast.com/files/1397201406/595-068-E.pdf). Length scaling, relative construction and material factors, fabric curves and lazybag dimensions are unvalidated assumptions documented in Method. No strength or suitability rating is implied. Use measured inputs when available.

The cloth model uses full sail area to estimate fabric weight. Active area drives wind loading. Reefed material is assumed to remain along the boom. The optional lazybag needs no measurements. A supplied total moment must include its windage.

The [rotational energy balance](https://openstax.org/books/university-physics-volume-1/pages/10-key-equations) adds initial kinetic energy and work over free travel, then driving work during stretch. Enter zero free travel if the tip speed is already specified at engagement. In the constant-moment case, with zero starting speed and fixed driving moment over fixed travel, mass changes speed at engagement but the driving work stays the same. Use scenario inputs only. Never induce a gybe to obtain measurements.

## Sailing scenarios

Choose **Accidental gybe** or **Slatting in swell** in step 1. Older saved comparison models retain their settings. Selecting a scenario keeps the boat measurements and switches to estimated energy and the selected catamaran model.

- In an accidental gybe the wind passes around the stern onto the boom side. See the [MAIB Roaring Meg investigation](https://assets.publishing.service.gov.uk/media/547c7063e5274a428d000097/Roaring_Meg.pdf#page=23). The model assumes a flat main along the boom. It counts from the bow through 180° at the stern, then adds the starting boom angle, including free travel, to find alignment. Step 3 compares wind 5°, 15° and 30° past alignment. These are illustrative sensitivity cases, with 15° selected initially. Each holds apparent wind fixed in the boat frame after backing. Catamaran torque changes with rotation and speed.  Wave-induced yaw can change the direction during the catch. The estimator excludes the preceding turn, roll, pitch and wave impacts.
- The separate advanced **Slack line** case uses existing observations of a slack line catching. Over a brief interval just before the catch, measure the tip displacement D relative to the boat and elapsed seconds t. With horizontal tip radius R, the speed estimate is 2 asin(D / (2R)) / t in radians per second. Rotational energy at that speed drives one inward catch. The model omits further wind and wave work and can miss a faster peak. It excludes preload, the opposite mainsheet catch, repeated shock, chafe and fatigue. Do not provoke a catch to measure it.

- **Slatting in swell** starts with the mainsheet and preventer already opposing one another. Enter the vertical difference between matching points on opposite hulls at one roll extreme, their actual spacing when level, the time for a complete cycle and the mast-front datum height above the water. Zero initial tension means unknown. If available, enter the measured preventer tension at the upright reference position.

## Reversing load from roll

This is a quasi-static sensitivity calculation for a boat upright on average. The roll axis lies at the waterline on the centreline. The roll amplitude is asin(deck height difference / beam). For a forward-facing camera fixed level to the boat, use atan2(horizon rise, image width) with both distances in pixels. Stabilisation, camera tilt and lens distortion can bias the result. For sinusoidal roll with amplitude φ radians and period T, the magnitude of angular acceleration at each extreme is φ(2π/T)². At those instants angular velocity is zero. Gravity across the deck and tangential acceleration reverse together. For a mass m at horizontal radius r along the boom and height z above the axis, its contribution to the moment at an extreme is m r cos(boom angle) [g sin φ + z φ(2π/T)²]. Divide by 9.80665 for kg·m. The model integrates the three spar sections and uses a triangular equivalent flying sail with height twice area divided by foot, uniform reefed cloth and cover along the boom, and discrete extra hardware. See the [CR Classification Society discussion of motion and acceleration](https://www.crclass.org/wp-content/uploads/2022/12/CSS-Guideline-V1_R.pdf#page=37) for general background. The axis and sail assumptions here are illustrative and have no vessel-specific validation.

At the reference position the two opposing moments balance. For a small inward rotation x, the preventer extends by a x and the mainsheet block span shortens by b x, with a and b the respective horizontal lever arms. The selected sheet is an ideal tackle with n parallel parts, loaded length n times the span plus any loaded return, and effective block stiffness n² EA / loaded length using the selected XLS3 diameter. For twin sheets only the selected leg is loaded. At each extreme solve a times preventer tension minus b times sheet block force equal to the signed external moment. Stop if either line unloads, snubber travel runs out or the small-motion approximation fails. The 0.05 radian cutoff is a numerical modelling choice.

With unknown pretension, the single-restraint equivalents are the external moment divided by each arm independently. Linear springs also allow an incremental split using angular stiffness a² k1 + b² k2, conditional on both lines remaining taut and within travel. No absolute peak or rating comparison is available without a starting tension. The two-extreme model excludes pressure reversals from sail flogging, dynamic amplification, multi-axis hull motion, direct wave impacts, repeated shock and fatigue.

## Load by apparent wind

In step 3, **View wind graph** compares the full sail and each enabled reef in one-knot increments. Drag the cursor or click the graph to inspect a speed. Each sample reruns the selected route with all other setup values held constant. Unresolved values leave gaps. The running window is adjustable and includes the entered winds. The graph uses the first catch for a gybe and the larger of the initial and stretched holding tensions in steady mode. There is no wind sweep in motion-only or prescribed-moment modes.

The upper graph checks line tension against the rope, inline hardware, boom, snubber and applicable winch limits. For a direct stop the deck load equals line tension. A return to the winch adds a second plot using the peak resultant of the two legs for the turning block and deck attachment. Enter verified ratings in step 2. Working limits are dashed. The optional dotted breaking references include new-rope test data, which do not establish working limits. The cursor table flags displayed references reached. The mathematical curves continue assuming intact components. Neither the graph nor its crossings establishes a safe operating envelope.

### TWS, AWS and a sudden slowdown

The [full main example](https://nfbr.net/boom-preventer/#broach) starts directly downwind at 25 kn apparent wind and 12 kn boat speed. The estimated true wind is 37 kn. At 5 kn boat speed the apparent wind would be 32 kn on the original heading. With the apparent wind 15° past alignment with the boom, the Lagoon 450F example gives about 34.1 kn at the catch. Each column compares a separate catch at the same backed sail angle. The model assumes steady true wind and excludes bow impact, deceleration forces and rotation during the catch.

For true wind speed T, boat speed V at the catch and apparent wind bearing B from the bow, AWS = V cos(B) + √(T² − V² sin²(B)). Boat speed is through the water along the heading.

Use apparent wind speed (AWS) at the boat. True wind speed (TWS) and boat speed must share a reference frame. On a direct run with the boat slower than the wind, AWS equals TWS minus boat speed. If TWS is 30 kn and the boat slows from 8 to 2 kn, AWS goes from 22 to 28 kn. A complete stop would bring AWS to 30 kn. See the [RYA explanation of apparent wind](https://sailtrain.org.uk/apparent-wind-explained/).

In step 3 open **Downwind speed reduction** for an optional comparison. The estimator applies the two scalar AWS values to separate catches at the same selected wind direction, preserving the original inputs. This is a sensitivity test. During a real turn the wind vectors change, and deceleration also acts on the boom. This model excludes that transient, wave impact and additional hull motion.

## Optional reef comparison

Choose zero to three reefs. Enter the full main area and the full clew station from the gooseneck pin. For each reef use the reefed clew station along the boom and the cumulative distance from the original tack up the luff to the reef tack. The estimated area removed between two successive rows is their mean clew station times the change in height. This assumes parallel rows and a tack at the gooseneck pin. For a curved foot, pronounced tack offset or non-parallel rows, prefer supplied sailmaker areas. The assumed horizontal force arm scales with clew station relative to the full main. Reefed mass remains aboard.

Step 3 compares an independent apparent wind speed per enabled sail setting, keeping rig geometry and scenario fixed. Select any row to update the diagrams. Example wind values are placeholders. The roll comparison instead holds the observed motion fixed and excludes wind pressure. Check imported setups for clew locations and force arms because earlier versions only stored one clew station.

### Equivalent apparent wind

Set the full-main wind in step 3. **Same load at** gives the apparent wind for each reef that reproduces the full-main line tension on the selected route. The entered reef winds remain independent. For gybes the target is the first catch. For steady holding it is the initial line tension. Slatting and prescribed moments have no wind-based comparison.

The search varies one reef wind within the input range, reruns the selected route through first arrest or static holding, and checks the candidate with the complete solver. The relative numerical tolerance is one part per million before rounding to 0.1 kn. This is a solver check only. A dash means no match was verified. Equal tension does not imply equal deck loads, a safe wind limit or a recommended reef point.

## Diagram positions

Step 3 overlays the initial boom, first maximum stretch and potential static balance on all three views. Select a card to highlight its boom and preventer. Pull is the 3D included angle at the boom attachment, measured between the directions to the gooseneck pin and the first deck fitting. Boom angle is measured from the aft centreline in plan. Tension is zero when the unloaded line first goes taut. A steady hold uses the initial holding force and has no shock peak.

Only a simulation that approaches equilibrium shows a settled estimate. If the line unloads, or the time window ends first, a possible balance is conditional on continued restraint and damping. The last sample may still be moving. The optional sections in steps 1 and 3 expose engineering assumptions and overrides.

## Catamaran stretch and rebound

Select the sailing scenario in step 1. Under Estimate loads, scrub the time trace to compare the line going taut, first arrest, rebound and possible static balance. First-arrest loads stay in the comparison table. New example setups use this mode. The separate Platino study retains a static comparison with a narrower monohull.

The level catamaran model integrates yaw, angular speed and work at fixed boom pitch. The assumed wind force depends on the signed normal component of apparent air velocity relative to the moving boom. A prescribed moment instead stays constant. The integration ends at loss of tension, near balance or the time limit. The line is an ideal spring and the changing air force can damp motion. A slack line could engage again. The model cannot predict that second impact.

The height check separately varies pitch at the same arrest yaw and original rope length. It shows the change in tension and block spacing. Mainsheet lead gives a force direction but its actual tension is unknown. The equivalent upward clew force balances the preventer and optional pulling vang moments alone. Topping lift is slack by assumption. The check does not solve the vertical motion of the rig or model a square-top sail's aerodynamic shape. For context on mainsheet, vang and leech interaction see [North Sails](https://www.northsails.com/en-us/blogs/north-sails-blog/t-10-tuning-guide).


## Three-point rig and outboard limits

The optional three-point rig check assumes swept shrouds. Measure the chainplate on the same side as the boom. It may sit farther inboard than the cleats. The opposite fitting is mirrored for illustration. A common connection point for the shroud and preventer is assumed. A plotted attachment does not establish structural suitability.

In step 2 enter the upper endpoint of the straight shroud segment spanning the boom height. This may be at a spreader. Red marks the calculated boom centreline contact position. Gold marks a separate maximum operating offset supplied by the user for sail shape, fittings and chafe. Check it for each reef. A zero operating limit disables that additional check and raises a warning. The example 5 m value is fictional. Neither line establishes safe clearance.

The code compares the outermost position, including any specified free swing before line engagement, to both limits. Known engagement energy alone does not determine earlier travel. Older setups retain existing chainplate locations and have no operating offset until entered. Review the upper shroud example dimensions when opening a saved file.


## Curved decks

Measure each local deck elevation relative to the deck at the mast front. Enter positive for higher and negative for lower. Add the local height of the fitting in the separate field. This handles camber, sheer and fittings mounted on different levels. A dashed zero line in the rear and side views is a reference. Short ticks represent individual local measurements. The app does not infer an entire surface from isolated points.

For fittings located by tape you may instead use vertically aligned marks. Enter the spacing and the straight distances to the same attachment point from the lower mast-front mark and the mark directly above it. The upper mark must be plumb above the lower one, including on a raked mast. The second tape determines the height. The forward reference tape still determines the plan position. For the boom tip over water use the vertical difference from the gooseneck pin. Old setups preserve their original heights with local offsets defaulting to zero.


## Three-distance fitting survey

The optional survey uses A (mast front at deck level), B (gooseneck pin centre) and C (genoa tack pin or another forward centreline mark). Enter the horizontal gooseneck setback to orient the triangle. Enter A–B or gooseneck height. For C use A–C and B–C, A–C and elevation, or horizontal distance and elevation. Always use the same marks.

Measure from each reference to the same point on each chainplate, cleat, other preventer fitting and winch. The solution uses the intersection of three spheres with the selected side resolving the mirror ambiguity. The side is relative to the boom. Verify it when changing tack.

Under Clear tape paths choose a fallback independently for each fitting. Two clear paths need the fitting elevation relative to A. A and B are often close in plan, amplifying tape errors when C is obstructed. Alternatively measure all three tapes to a target plumb above the fitting and supply the target rise. If no direct paths exist, use horizontal offsets and elevation. Never follow the cabin surface with the tape. Converted values are geometric equivalents. Check them against actual measurements.

## Mainsheet arrangements

[Lewmar describes horizontal bends for multihull mainsheets](https://www.lewmar.com/mst_attachment/attachment/click/attachment_id/248/#page=11). The model assumes a level circular arc with radius equal to the horizontal reach of the mainsheet fitting. At transverse distance y, the car sits sqrt(radius² - y²) aft of the gooseneck. The car stays fixed at the selected position during a load case. A straight track uses one constant distance aft for every car position. The two estimated alignments are modelling choices. For a different curve use a fixed lower block at the actual pivot location.

For a straight, level traveller, measure usable travel between the car pivot positions at both stops. A centred track uses half the width on each side. Enter unequal reaches separately and measure intermediate positions from the port stop. Record the pivot's fore-and-aft position from the mast front.

Use the centre of the attachment pin for a swivelling block, or approximate the centre of the loaded leads on a rigid block. [Harken's attachment drawings](https://gallery.harken.com/gallery/ff8bb7e7-eb75-4582-a98b-b7471d1ace3f.pdf#page=3) illustrate typical hardware. Keep the rig secured and unloaded during measurement.

1. Measure vertically to the boom underside at the mainsheet station from the pivot, or from the track top and subtract the track-to-pivot rise once. Transfer the height with a level if the points cannot line up. Keep the boom pitch unchanged. Existing setups use pivot height above the local base.
2. With the boom prevented out, measure the straight span from the pivot to that same station. The solver uses the gap, span and lower position to find the boom bearing. Where two positions fit, select the one observed aboard. Alternatively enter the horizontal tip offset.
3. The lead angle below horizontal is asin(vertical gap / straight span). The three pull components follow the 3D line between the attachment points. The turning arm is the signed moment about the vertical gooseneck axis per unit of pull. The car stays fixed during each simulation. The slatting model uses this arm. The gybe display checks changes in span without enforcing a taut sheet or predicting traveller loads.

Select the mounting surface separately from the arrangement. The user supplies actual elevations and positions. The estimator supports a straight or curved traveller, a fixed block, the measured apex of a bridle or two independent lower blocks leading to the same boom station. The twin sheet span check assumes separate port and starboard leads. A double-ended sheet through a common block is a single lead. The simulation does not compute sheet tension or a moving bridle apex.

Examples include [cockpit and aft-helm arrangements](https://www.cruisingworld.com/deck-designs/), [coachroof bridles](https://www.jeanneau.com/en-us/articles/2278-sailboat-review-jeanneau-sun-odyssey-380), [overhead arches](https://www.beneteau.com/page-innovation/mainsail-arch) and [bridgedeck, cabin-top and transom arrangements](https://sailboatrefit.com/how-to-update-mid-boom-sheeting/).

## Publishing

After committing and running the tests, run `node build.cjs` to emit the committed HTML with the revision and date in its footer. The local HTML also works on its own. Publish only the stamped HTML as index.html. Verify the public copy and its build number after upload.

## Eyes, knots and age

Reset opens the [Lagoon 450F](https://nfbr.net/boom-preventer/#lagoon450f) with a 12 mm polyester preventer led through a turning block at the midships cleat and back to a cockpit winch. Check the actual line and both ends. Existing saved setups keep their settings.

Choose **Review rope strength** in Setup or open **Rope strength and working limits** in step 2. Choose **Connections and condition** for a comparison without percentages. If unsure, select unknown. The example for two to four years in sun applies only to polyester double braid. Never assume age alone determines remaining strength.

The **25% warning** appears when estimated line tension reaches one quarter of the original breaking strength. The estimator uses the documented unspliced minimum in percentage mode. Otherwise it uses the published minimum, the published average where no minimum is available, or a supplied original rating for a custom line. An unknown rating leaves the warning unavailable. Failure can occur below 25%. Check the working load limit and the remaining strength separately. The warning applies to line tension. A turning block carries the combined pull of both legs.

A spliced reference already includes the eye. The weaker end governs. The lower estimate appears in checks and under **Show breaking forces**. It cannot establish a working limit. Stop using suspect rope and seek qualified advice. Enter verified working limits last. Changing the rope strength assumptions clears the rope working limit.

[View published ranges, sources, assumptions and the worked example](ROPE-STRENGTH.md).

## Midships cleat and cockpit winch

The [Lagoon 450F example](https://nfbr.net/boom-preventer/#midships) uses the midships cleat as the turning point. The forward cleat remains available for comparison. The displayed cleat load combines the pulls towards the boom and the winch, assuming equal tension in both sections. The 25% warning applies to line tension. Enter the cleat and block working limits separately. Remaining assembly strength is unknown without matching data for the winch return. Verify the suitability of the cleat and supporting structure with a qualified marine rigger.
