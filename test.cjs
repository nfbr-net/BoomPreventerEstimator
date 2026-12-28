const fs = require("node:fs");
const assert = require("node:assert/strict");
const source = fs
  .readFileSync(__dirname + "/index.html", "utf8")
  .split("<script>")[1]
  .split("</script>")[0];
const elements = {};
const document = {
  getElementById(id) {
    return (elements[id] ??= {
      closest() {
        return {};
      },
      classList: { toggle() {} },
    });
  },
};
const { solve, defaults, apply } = new Function(
  "document",
  "window",
  source + ";return {solve,defaults,apply}",
)(document, {});
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, x + " != " + y);
const base = solve(defaults);
near(solve({ ...defaults, mode: 1, span: base.sheet }).angle, base.angle);
near(solve({ ...defaults, side: 1, car: 0 }).sheet, base.sheet);
near(solve({ ...defaults, custom: 5.4, car: 3 }).sheet, base.sheet);
assert.throws(() => solve({ ...defaults, offset: 8 }));
assert.throws(() => solve({ ...defaults, mode: 1, span: 50 }));
// At right angles the 4 m boom carries a 4 kN m moment with 1 kN tension.
const known = {
  ...defaults,
  L: 4,
  attach: 4,
  block: 4,
  z: 2,
  tip: 2,
  offset: 4,
  x2: -3,
  y2: 4,
  z2: 2,
  x4: 2,
  y4: 4,
  z4: 2,
  drive: 1,
  moment: 4,
  strain: 5,
  ref: 1,
};
const result = (d) => solve(d).rows[2];
const stop = result({ ...known, returning: 0 });
near(stop.T, 1);
near(stop.fitting, 1);
near(stop.stretch, 0.15);
near(result(known).fitting, 2);
near(result(known).stretch, 0.4);
near(result({ ...known, y4: 3, x4: -3 }).fitting, Math.SQRT2);
near(result({ ...known, snub: 1, sref: 1 }).stretch, 0.52);
assert.ok(result({ ...known, snub: 1, sref: 0.2 }).reason);
assert.ok(result({ ...known, x2: 1 }).reason);
const shock = result({ ...known, shock: 1, energy: 100 });
near(shock.stretch ** 2 / (2 * 0.4), 0.1 + 4 * shock.rotation);
assert.ok(result({ ...known, shock: 1, energy: 1e7 }).reason);
assert.ok(result({ ...defaults, reef: 1 }).T < result(defaults).T);
for (let boat of [0, 1])
  for (let side of [0, 1])
    for (let point = 0; point < 4; point++) {
      apply({ ...defaults, boat, side, point });
      assert.ok(!/NaN|undefined|Infinity/.test(elements.views.innerHTML));
    }
console.log("Geometry, loads, compliance, arrest and render checks passed.");
