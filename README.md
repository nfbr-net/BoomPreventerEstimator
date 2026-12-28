# Boom Preventer Estimator

[Open the estimator](https://nfbr.net/boom-preventer/) or download index.html and open it locally. No server, build step or dependencies are required. Measurements remain in your browser. Save setup downloads JSON for later use.

**Experimental engineering model.** The defaults are fictional. No full-scale load validation has been performed. Do not select equipment or assess a safe wind limit from these estimates. Consult a qualified marine rigger.

## Measuring a boat

1. Set a common deck plane. Use the gooseneck as the horizontal origin. Enter hull and boom measurements in metres. Choosing a hull changes the outline only. Enter the actual fittings for your boat.
2. Measure the horizontal offset of the boom tip from the centreline, or a single straight span between mainsheet block centres. In span mode set the traveller endpoints and car first. If two boom positions fit, check the top view and choose the matching one.
3. Enter the boom eye distance along the spar. For each deck fitting measure aft (negative forward), across towards the boom side (negative opposite) and height. Recheck asymmetrical fittings when changing sides.
4. Choose a direct stop or one turning block and a straight return to the cockpit winch. Verify clearances independently. The diagrams project the initial geometry and do not detect collisions.
5. Enter the estimated yaw moment or model the horizontal sail force from apparent wind. Edit the selected reef area and force arm. Supply measured elongation and optional snubber data. Compare rows under identical assumptions.

## Model

See **Method** in the app for equations and boundaries. The preventer alone balances the assumed yaw moment. The lever arm comes from the vertical component of a cross product. The turning load includes both rope legs at equal tension. Steady stretch assumes fixed geometry. The optional arrest calculation follows a rotating boom and a linear spring with no preload. It stops reporting loads when no arrest is found within the model or snubber travel is exceeded. A dash indicates an unavailable value. Select a row for its warning.

The [NASA force equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/) explains the coefficient approach. [Harken](https://gallery.harken.com/gallery/49fdd822-a6f4-4953-a4be-b696514cccec.pdf) illustrates turning loads. The [MAIB CV21 investigation](https://assets.publishing.service.gov.uk/media/58ee0b5040f0b606e7000166/MAIBInvReport07_2017.pdf) describes hazards of an accidental gybe. These references do not validate the example inputs or the estimator.

## Development

Run node test.cjs with Node.js 22 or newer. The checks exercise the embedded model and SVG generation. Publish only index.html with its licence notice. Report issues with a sanitised setup and the expected result.

[MIT licence](LICENSE)
