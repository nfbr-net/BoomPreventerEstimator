# Boom Preventer Estimator

[Open the estimator](https://nfbr.net/boom-preventer/) or download index.html and open it locally. No server, build step or dependencies are required. The app saves complete inputs and the current step in local browser storage. Save file downloads a JSON backup. Copy setup link embeds all values in a URL fragment. Anyone with the link can read them. Shared setups update their own URL as you edit and leave the ordinary local setup untouched. Copy the revised link before closing the tab.

**Experimental engineering model.** The defaults are fictional. No full-scale load validation has been performed. Do not select equipment or assess a safe wind limit from these estimates. Consult a qualified marine rigger.

## Measuring a boat

1. **Ask questions.** Select hull, boom side, attachment, termination, car position, boom location method, reef, snubber and load scenario.
2. **Make key measurements.** Use a common deck plane and measure the horizontal distance aft from the front face of the mast to the gooseneck pin centre. Deck positions and the traveller use the mast front. The boom pivots at the pin. The example pin setback of 0.35 m must be replaced with the actual value. Older JSON files import with zero setback to retain their original geometry.
   - Measure each boom station from the pin. The example uses a 6 m boom, clew at 5.5 m, mainsheet at 4.5 m and preventer at 4 m. The clew station is a visual check. Enter the sail force arm independently.
   - Use tip offset or a single straight span between mainsheet blocks. Check which side of the pin-to-car ray the boom occupies.
   - For an outboard cleat use two straight tape lengths from centreline marks at the mast front and the genoa tack pin (catamaran) or bow (monohull). Measure between the marks as well. Enter all three heights. The model projects each tape length into plan and intersects two circles on the boom side. For opposite-side fittings use negative across offsets. Hull outlines are indicative.
   - Recheck reference distances when changing hull type. The app converts valid positions to example distances for the new reference. Check the line and snubber data against supplier figures.
3. **Calculate / Display.** Enter the assumed yaw moment or specify wind, effective coefficient, sail area and horizontal force arm. Compare routes in the table and visually verify the projections. The return route assumes a single frictionless turn and a straight line to the winch. Check clearances separately.

## Model

See **Method** in the app for equations and boundaries. The preventer alone balances the assumed yaw moment. The lever arm comes from the vertical component of a cross product. The turning load includes both rope legs at equal tension. Steady stretch assumes fixed geometry. The optional arrest calculation follows a rotating boom and a linear spring with no preload. It stops reporting loads when no arrest is found within the model or snubber travel is exceeded. A dash indicates an unavailable value. Select a row for its warning.

The [NASA force equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/) explains the coefficient approach. [Harken](https://gallery.harken.com/gallery/49fdd822-a6f4-4953-a4be-b696514cccec.pdf) illustrates turning loads. The [MAIB CV21 investigation](https://assets.publishing.service.gov.uk/media/58ee0b5040f0b606e7000166/MAIBInvReport07_2017.pdf) describes hazards of an accidental gybe. These references do not validate the example inputs or the estimator.

## Development

Run node test.cjs with Node.js 22 or newer. The checks exercise the embedded model and SVG generation. Publish only index.html with its licence notice. Report issues with a sanitised setup and the expected result.

[MIT licence](LICENSE)
