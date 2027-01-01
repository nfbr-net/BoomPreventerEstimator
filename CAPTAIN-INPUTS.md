# Captain’s guide to the Boom Preventer Estimator

Use this tool to compare setups. **Safe wind limits and hardware selection require independent assessment.** Initial values are examples. Check them against your boat, even if you opened a saved setup.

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

## 1. Ask questions

- Choose Metric or US. For US lengths, type feet and inches such as 6′ 2 1/2″. For rope diameter, type inches such as 1/2. Wind speed always uses knots.
- Select the side of the catamaran the boom is on. The centreline runs halfway between the hulls. Port is left when facing the bow. Starboard is right.
- Select **Accidental gybe** if the wind pushes on the other side of the mainsail and the boom tries to swing in. Select **Slatting in swell** if the mainsheet and preventer are both tight and the boat rolls.
- Follow the preventer from the boom. Choose the first deck fitting where the rope ends or turns. If it turns and runs back to a winch, select the winch option. Tick only the extra fittings you want to compare.
- Check the rope label or invoice for material, braid and diameter. The cover may hide a different core. If you choose a custom rope, you will need the maker’s stretch figures.
- Choose how the mainsheet attaches to the boat. A traveller is a car that slides along a track. A bridle has two legs that meet above the deck. With two independent sheets, choose the block you measure to. For roll, the estimator assumes only one sheet takes the load.
- Select a shroud check only if you have the rig measurements. You may need the chainplate position for this check even if the preventer goes elsewhere.
- Choose up to three reefs. Choose the sail setting to show in the pictures. Tick the lazybag option if fitted. Its weight and windage are estimates.
- Check the boom and sail materials against your records. Select the snubber type if you use one. Select the vang only if it pulls the boom down. The estimator assumes the topping lift is slack.

Leave the specialist settings closed for a normal comparison. The estimator derives angles from distances.

## 2. Make key measurements

**Use a safely secured boom and unloaded lines.** Keep the boom in the same position throughout. Never make the boat gybe or roll to get a reading. Never climb the rig or stand near moving gear to fill in a field.

### Measure along the bottom of the boom

The gooseneck pin is where the boom pivots at the mast. Put the zero end of the tape directly below the centre of the gooseneck pin. Run the tape along the underside. Keep the same starting point. Move outwards from the nearest fitting and finish at the tip. The order on your boom may differ.

| Read the tape at | What to look for |
|---|---|
| Preventer | The middle of the strap or bracket for the preventer |
| Mainsheet | The middle of the strap or bracket for the mainsheet |
| Full sail clew | Directly below the back corner at the foot of the full sail |
| Boom tip | The far end of the boom |

Ignore how far the fittings hang below the boom. The two ropes may attach at different places.

### Measure the boom position

Start under the boom where the mainsheet attaches. Measure in a straight line to the lower attachment. Leave the boom where it is. Do not follow the rope around the blocks.

| Setup | Where the tape ends |
|---|---|
| Traveller | Centre of the pin where the lower block swivels on the car. If fixed, use the middle of the rope runs. |
| Twin sheets | Centre of the lower block on the side you selected |
| Fixed block | Centre of the lower block |
| Bridle | Where the legs meet. Use a recorded position under load. |

Sometimes two boom positions fit. Select the tip distance that matches your boat in the top view. If unsure, choose **Boom tip to boat centreline**. Measure sideways and level from the tip to the centreline. On a catamaran the centreline is halfway between the hulls.

### Measure the preventer

Find the tie-off or turning point on deck. End all three measurements at that same point.

1. Measure straight from the underside of the boom where the preventer attaches.
2. Measure straight from the centre of the gooseneck pin.
3. Use a level to mark the height of the boom attachment above the fitting. Measure straight down from that height to the fitting.

Leave out the rope from the turn to the winch. Check the fitting in all three views. Two positions can fit the readings. The estimator picks the one that pulls the boom away from the centreline. If it looks wrong or a cabin blocks the tape, choose **Deck marks**. If you change the boom position, measure the straight distances and heights again.

### Measure the mainsheet supports

- **Height.** Measure straight up from the car pivot to the height of the boom underside at the mainsheet attachment. If the boom is off to one side, use a level to carry that height across.
- **Starting at the track instead?** Measure up from the top of the track to the pivot pin. Then start at the track top again and measure up to the boom height. Enter both readings. The estimator does the subtraction.
- **Width.** Measure between the two places the pivot pin reaches at the stops. Leave out any unused track. If the stops are uneven, measure from the centreline to each stop separately. For a custom car position, measure sideways from the port stop. On a curved rail use the transverse distance across the boat.
- **Position.** Measure back from the front face of the mast. For fixed blocks, twin sheets or a bridle, enter the sideways and height readings shown on the form.

### Measure the mast, hull and remaining fittings

Use the deck at the front of the mast as zero height. Above it is positive. Below it is negative. Compare heights with a level. Decks, roofs and cockpit floors can be at different heights.

Measure horizontally back from the front of the mast to the centre of the gooseneck pin. This includes the mast and its bracket. For the hull drawing, enter overall length, width and distance back to the stern. If the boom tip is over water, compare the underside at the tip with the underside at the gooseneck pin.

For a winch return, include the winch position. If using the shroud check, find the straight part of the shroud beside the boom on the rig plan. Its lower end is the chainplate pin. Its upper end may be a spreader. The model assumes a shared point if you also attach the preventer there. Enter 0 if you do not know a separate limit for boom tip travel. Never swing the boom against the wire to check.

| If you can measure | What to do |
|---|---|
| Along and across the deck | Measure back (+) or forward (−) from the mast front. Measure sideways from the centreline. Follow the side signs shown beside the field. |
| From two marks | Use one at the mast front and another forward on the centreline. Measure between marks, then from both to the fitting. Enter the fitting height. This method puts the fitting on the boom side. |
| From two marks at the mast for height | Place one directly above the other. Check with a plumb line. Measure the gap and the straight distance from each mark to the fitting. |
| From three marks | A is the mast front at deck level. B is the gooseneck pin centre. C is the genoa tack pin or another forward mark. All three must be on the centreline. Measure the distances requested between marks, then from each mark to the fitting. |
| Only two of the three paths | Choose the blocked path. Measure from the two clear marks and enter the fitting height above or below A. If only A and B are clear, errors can be large. |
| To a point above the fitting | Put a mark directly above it. Measure up to that mark and end all three tapes there. If this also fails, measure along and across the deck. |

### Check sail sizes, rope and ratings

- Use the mainsail area alone. For each reef, measure from the gooseneck pin to the reefed clew along the boom. Use the sailmaker’s remaining area if known. Otherwise measure up the sail’s front edge from the original bottom corner to that reef eye. Start at the same corner for every reef.
- The straight preventer and winch runs are already counted. Add only extra rope that takes the load. Leave out loose tails. A nylon snubber replaces part of the line, so count it once.
- For a device, check the model, size, rope diameter and wraps. Use the maker’s test load, extra stretch and maximum travel. Dimensions alone cannot tell you how much it stretches. Never load-test it yourself for this form.
- Leave unknown ratings at 0. Check the rope, boom attachment, other fittings, snubber, block, winch and deck support. At a turn, both sides of the rope pull on the block. A breaking load is never a working limit.

## 3. Estimate loads

**Check the pictures first.** Does the boom point the right way? Is the car in the right place? Does the preventer run to the right fitting? Correct the measurements before comparing loads.

### Wind and reefs

The [full main example](https://nfbr.net/boom-preventer/#broach) starts directly downwind at 25 kn apparent wind and 12 kn boat speed. The estimated true wind is 37 kn. At 5 kn boat speed the apparent wind would be 32 kn on the original heading. With the apparent wind 15° past alignment with the boom, the Lagoon 450F example gives about 34.1 kn at the catch. Each column compares a separate catch at the same backed sail angle. The model assumes steady true wind and excludes bow impact, deceleration forces and rotation during the catch.

Use apparent wind speed (AWS), the wind felt aboard. True wind speed (TWS) can be higher when running downwind. For example, with 30 knots of true wind directly astern, slowing from 8 to 2 knots takes AWS from 22 to 28 knots. Use the same speed reference for both readings. Once the boat turns, use the instruments.

Enter 0 for tip travel if the preventer is tight. If loose, estimate how far the tip moves before the rope goes tight. Where travel is uncertain, compare a range of distances.

Set the full-main wind speed first. **Same load at** gives the wind speed for each reef that produces the same estimated preventer pull. Follow the vessel’s reefing guidance. Move the graph slider to compare loads at the same wind speed. Dashed lines are entered limits. Dotted lines are breaking loads. Gaps mean the estimator could not find a result.

### Slatting in swell

Use existing observations or video. At the biggest roll, compare the heights of matching deck points on opposite sides. Or use a forward-facing camera fixed level to the boat with stabilisation off. Count the pixels between the horizon heights at the left and right edges. Time a full roll from one side high until that same side is high again.

Measure the deck height at the mast front above the water. Enter the starting preventer tension only from a load display. Zero means unknown. Count the rope strands pulling on the boom block and the tight sheet beyond the blocks. The model assumes polyester double braid.

For a separate **slack line** catch, use existing video. Measure the tip movement and elapsed time over the same short interval just before the line goes tight.

### Optional details

Use builder or sailmaker records for boom weights, section areas, density, hardware, cloth and battens. If entering boom weights, divide the boom into three equal lengths starting at the gooseneck pin. Add extra hardware only once. Leave unknown vang pull at 0. The rise and drop test shows what a height change would do to the result. It cannot predict how far the boom will lift.

The specialist force, speed and energy settings are assumptions unless you have measured data. The diagrams and loads are estimates. Have a qualified marine rigger check the installation.

## Eyes, knots and age

Reset opens the [Lagoon 450F](https://nfbr.net/boom-preventer/#lagoon450f) with a 12 mm polyester preventer led through a turning block at the midships cleat and back to a cockpit winch. Check the actual line and both ends. Existing saved setups keep their settings.

Choose **Review rope strength** in Setup or open **Rope strength and working limits** in step 2. Choose **Connections and condition** for a comparison without percentages. If unsure, select unknown. The example for two to four years in sun applies only to polyester double braid. Never assume age alone determines remaining strength.

The **25% warning** appears when estimated line tension reaches one quarter of the original breaking strength. The estimator uses the documented unspliced minimum in percentage mode. Otherwise it uses the published minimum, the published average where no minimum is available, or a supplied original rating for a custom line. An unknown rating leaves the warning unavailable. Failure can occur below 25%. Check the working load limit and the remaining strength separately. The warning applies to line tension. A turning block carries the combined pull of both legs.

A spliced reference already includes the eye. The weaker end governs. The lower estimate appears in checks and under **Show breaking forces**. It cannot establish a working limit. Stop using suspect rope and seek qualified advice. Enter verified working limits last. Changing the rope strength assumptions clears the rope working limit.

[View published ranges, sources, assumptions and the worked example](ROPE-STRENGTH.md).
