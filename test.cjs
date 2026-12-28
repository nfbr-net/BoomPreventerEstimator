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
const mockWindow = {
  location: { hash: "" },
  localStorage: {
    setItem(k, v) {
      this[k] = v;
    },
    getItem(k) {
      return this[k];
    },
  },
  history: {
    replaceState(a, b, h) {
      mockWindow.location.hash = h;
    },
  },
};
const {
  restore,
  encode,
  decode,
  go,
  solve,
  defaults,
  apply,
  locate,
  tapes,
  upgrade,
  changeBoat,
  read,
} = new Function(
  "document",
  "window",
  source +
    ";return {restore,encode,decode,go,solve,defaults,apply,locate,tapes,upgrade,changeBoat,read}",
)(document, mockWindow);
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
  foot: 3.5,
  setback: 0,
  attach: 4,
  block: 4,
  z: 2,
  tip: 2,
  offset: 4,
  tape2: 0,
  tape1: 0,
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

const setup = {
  ...defaults,
  baseline: Math.hypot(5, 1),
  mastZ: 1.5,
  refZ: 0.5,
  z2: 0.2,
};
const expected = [-3, 2.5, 0.2];
const [m2, f2] = tapes(setup, expected);
near(m2, Math.hypot(3, 2.5, 1.3));
near(f2, Math.hypot(2, 2.5, 0.3));
const measured = { ...setup, m2, f2 };
locate(measured, 2).forEach((v, i) => near(v, expected[i]));
near(result(measured).T, result({ ...measured, tape2: 0, x2: -3, y2: 2.5 }).T);
assert.throws(() => solve({ ...measured, m2: 0.1 }));
assert.throws(() => solve({ ...measured, baseline: 0.9 }));
const legacy = { ...defaults, bow: 5 };
delete legacy.stern;
assert.equal(upgrade(legacy).tape2, 0);
near(locate(legacy, 2)[0], defaults.x2);
apply(defaults);
changeBoat(1);
near(result(read()).T, result(defaults).T);
assert.equal(read().refType, 1);
changeBoat(0);
near(result(read()).T, result(defaults).T);
console.log(
  "Tape triangulation, height correction, hull switching and legacy setups passed.",
);

const shifted = solve({ ...defaults, setback: defaults.setback + 0.25 });
near(shifted.points[2][0], base.points[2][0] - 0.25);
near(shifted.car[0], base.car[0] - 0.25);
near(shifted.boom(4)[0], base.boom(4)[0]);
near(result({ ...defaults, block: 3 }).T, result(defaults).T);
near(result({ ...defaults, foot: 4 }).T, result(defaults).T);
assert.notEqual(result({ ...defaults, attach: 3 }).T, result(defaults).T);
assert.throws(() => solve({ ...defaults, foot: 7 }));
apply({ ...defaults, attach: 3.9 });
go(2);
restore();
near(read().attach, 3.9);
assert.equal(elements.panel2.hidden, false);
mockWindow.location.hash = encode({ ...defaults, attach: 3.8 }, 3);
restore();
near(read().attach, 3.8);
apply({ ...defaults, attach: 3.7 });
near(decode(mockWindow.location.hash)[1].attach, 3.7);
mockWindow.location.hash = "";
restore();
near(read().attach, 3.9);
assert.throws(() => decode("#setup=oops"));
console.log(
  "Setback, independent stations, autosave and shared URL isolation passed.",
);
