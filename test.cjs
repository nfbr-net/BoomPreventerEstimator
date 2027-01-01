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
      id,
      closest(selector) {
        return selector === "label" ? (this.label ??= { firstChild: {} }) : {};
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
  waveInputs,
  linePanel,
  reachedQuarter,
  lagoonSetup,
  sourceFor,
  toggleMeasured,
  lagoon450,
  newSetup,
  pick,
  heights,
  sheetLead,
  windPoint,
  windLimits,
  windPlot,
  slowdown,
  slowPanel,
  fillWind,
  currentWind,
  amount,
  factor,
  equivalentWind,
  sailFor,
  useGybe,
  catWind,
  tapeValue,
  tapeText,
  positions,
  pullAngle,
  ropeData,
  elasticity,
  componentChecks,
  findTerms,
  convertSurvey,
  example,
  verticalCase,
  changeUnits,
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
    ";return {waveInputs,linePanel,reachedQuarter,lagoonSetup,sourceFor,toggleMeasured,lagoon450,newSetup,pick,heights,sheetLead,windPoint,windLimits,windPlot,slowdown,slowPanel,fillWind,currentWind:()=>windJob,amount,factor,equivalentWind,sailFor,useGybe,catWind,tapeValue,tapeText,positions,pullAngle,ropeData,elasticity,componentChecks,findTerms,convertSurvey,example,verticalCase,changeUnits,restore,encode,decode,go,solve,defaults,apply,locate,tapes,upgrade,changeBoat,read}",
)(document, mockWindow);
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-7, x + " != " + y);
const base = solve({ ...defaults, compare0: 1, compare1: 1 });
near(solve({ ...defaults, mode: 1, span: base.sheet }).angle, base.angle);
near(solve({ ...defaults, side: 1, car: 0 }).sheet, base.sheet);
near(solve({ ...defaults, custom: 5.4, car: 3 }).sheet, base.sheet);
assert.throws(() => solve({ ...defaults, offset: 8 }));
assert.throws(() => solve({ ...defaults, mode: 1, span: 50 }));
// At right angles the 4 m boom carries a 4 kN m moment with 1 kN tension.
const known = {
  ...defaults,
  L: 4,
  rig: 1,
  energyMode: 1,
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

const moving = {
  ...defaults,
  massMode: 0,
  shock: 1,
  speed: 2,
  chord: 0.3,
  bag: 1,
};
const run = solve(moving);
const k = run.kinetic;
const radius = Math.sqrt(moving.L ** 2 - (moving.tip - moving.z) ** 2);
near(
  k.E,
  0.5 * k.I * (2 / radius) ** 2 +
    run.M * 1000 * 2 * Math.asin(0.3 / (2 * radius)),
);
assert.ok(run.M > base.M);
assert.equal(solve({ ...moving, drive: 1 }).M, defaults.moment);
assert.ok(k.I > solve({ ...moving, bag: 0 }).kinetic.I);
assert.ok(solve({ ...moving, rootMass: 12, endMass: 18 }).kinetic.I > k.I);
assert.ok(solve({ ...moving, area0: 60 }).kinetic.gsm > k.gsm);
assert.equal(solve({ ...moving, reef: 1 }).kinetic.gsm, k.gsm);
near(solve({ ...moving, reef: 1 }).kinetic.bundled, (12 * k.gsm) / 1000);
assert.equal(solve({ ...moving, gsm: 375 }).kinetic.gsm, 375);
const metal = solve({ ...moving, massMode: 1 }).kinetic;
near(metal.sparMass, 4 + 2 * 2700 * (3200 + 2750 + 2300) * 1e-6);
assert.ok(metal.I > solve({ ...moving, massMode: 1, spar: 1 }).kinetic.I);
assert.ok(solve({ ...moving, chord: 10 }).sweep.reason);
assert.throws(() => solve({ ...moving, rig: 1, chord: 10 }));
assert.ok(run.rows[2].T > base.rows[2].T);
apply(moving);
elements.us.value = "1";
changeUnits();
assert.equal(read().us, 1);
near(read().L, 6);
assert.equal(elements.L.value, "19′ 8 7/32″");
assert.ok(elements.results.innerHTML.includes(" lb"));
assert.ok(elements.results.innerHTML.includes("ft·lb"));
elements.L.value = "20";
near(read().L, 6.096);
elements.us.value = "0";
changeUnits();
near(read().L, 6.096);
console.log(
  "SI/US conversion, energy, reef mass, material, hardware and lazybag checks passed.",
);

near(run.bagMass, 4.116);
near(run.bagArea, radius * 0.16);
near(base.bagMass, 0);
near(base.bagMoment, 0);
assert.ok(solve({ ...moving, reef: 1 }).bagArea > run.bagArea);
near(solve({ ...moving, reef: 1 }).bagMass, run.bagMass);
console.log("Automatic lazybag checks passed.");

const auto = { ...moving, massMode: 2 };
for (let spar = 0; spar < 3; spar++) {
  const masses = [0, 1, 2].map(
    (build) => solve({ ...auto, spar, build }).kinetic.sparMass,
  );
  assert.ok(masses[0] < masses[1] && masses[1] < masses[2]);
  near(result({ ...defaults, spar, build: 2 }).T, result(defaults).T);
  near(solve({ ...moving, spar, build: 2 }).kinetic.I, k.I);
}
near(solve(auto).kinetic.sparMass, 39.28);
console.log("Nine boom presets and measured mass precedence passed.");
const cat = { ...defaults, shock: 2 };
const current = solve(cat),
  q = current.rows[2],
  h = q.history;

apply(cat);
go(3);

assert.ok(h.peak.m > current.M);
assert.ok(h.samples.some((z) => z.v < 0));
assert.ok(h.eq.T < q.T);
assert.ok(Math.abs(h.samples.at(-1).T - h.eq.T) < 0.01);
assert.ok(
  Math.abs(current.kinetic.E + h.peak.work - 500 * q.T * q.stretch) < 0.01,
);
const constant = { ...cat, drive: 1, energyMode: 1, energy: 300 };
assert.ok(
  Math.abs(result(constant).T - result({ ...constant, shock: 1 }).T) < 0.0001,
);
assert.match(result(constant).history.stop, /unloaded/);
assert.throws(() => solve({ ...cat, boat: 1 }));
for (const delta of [-0.25, 0, 0.25]) {
  const c = verticalCase(cat, current, q, delta);
  if (!delta) near(c.T, q.T);
  console.log(delta, c.T, c.down, c.span - current.sheet, c.clewLift);
}
const withVang = { ...cat, vang: 1, vangForce: 1 };
assert.ok(
  verticalCase(withVang, current, q, 0).clewLift >
    verticalCase(cat, current, q, 0).clewLift,
);
elements.taut.onclick();
elements.peak.onclick();
elements.eq.onclick();
assert.ok(!/NaN|Infinity|undefined/.test(elements.results.innerHTML));
console.log(
  "Rebound, first peak, equilibrium, vertical geometry and time controls passed.",
);
assert.ok(base.points[0][0] > 0);
assert.ok(base.points[0][1] < base.points[1][1]);
const aligned = solve({
  ...defaults,
  compare0: 1,
  compare1: 1,
  tape0: 0,
  y0: base.points[1][1],
});
near(aligned.points[0][1], aligned.points[1][1]);
near(aligned.rows[1].T, base.rows[1].T);
assert.notEqual(aligned.rows[0].T, base.rows[0].T);
apply(defaults);
assert.match(elements.views.innerHTML, /Opposite chainplate/);
apply({ ...defaults, rig: 1 });
assert.doesNotMatch(elements.views.innerHTML, /Opposite chainplate/);
console.log("Independent chainplate offsets and three-point plan passed.");

const straight = {
  ...defaults,
  tip: defaults.z,
  tape0: 0,
  x0: defaults.setback + 2,
  y0: 3,
  stayX: defaults.setback,
  stayY: 0,
  maxOut: 0,
};
near(solve(straight).sweep.hard, Math.atan2(3, 2));
near(solve({ ...straight, side: 1 }).sweep.hard, Math.atan2(3, 2));
assert.match(solve({ ...straight, offset: 5.1 }).sweep.reason, /shroud/);
assert.match(solve({ ...cat, maxOut: 4.6 }).sweep.reason, /before engagement/);
assert.match(solve({ ...cat, maxOut: 4.4 }).sweep.reason, /taut/);
assert.ok(solve({ ...cat, rig: 1, maxOut: 4.4 }).rows.length);
apply({ ...cat, maxOut: 4.4 });
assert.equal(elements.results.innerHTML, "");
assert.ok(elements.views.innerHTML.includes("Chainplate"));
console.log(
  "Shroud intersection and sail margin checks passed.",
  current.sweep,
);
const camber = {
  ...defaults,
  deck2: -0.3,
  z2: 0.1,
  refDeck: 0.14,
  refZ: 0.05,
  mastZ: 0.25,
  carDeck: 0.3,
  tipDeck: 0.12,
};
const equivalent = {
  ...defaults,
  z2: -0.2,
  refZ: 0.19,
  mastZ: 0.25,
  tz: 1.15,
  tip: 2.32,
};
near(result(camber).T, result(equivalent).T);
near(solve(camber).sheet, solve(equivalent).sheet);
const viaMarks = {
  ...camber,
  hm2: 1,
  upper2: Math.sqrt(camber.m2 ** 2 + 1.5 ** 2 + 2 * 1.5 * 0.45),
};
near(solve(viaMarks).points[2][2], -0.2);
near(result(viaMarks).T, result(camber).T);
near(result({ ...camber, tipMethod: 1, tipDiff: 0.22 }).T, result(camber).T);
assert.throws(() => solve({ ...viaMarks, separation: 0 }));
assert.throws(() => solve({ ...viaMarks, upper2: 30 }));
apply(viaMarks);
assert.ok(!/NaN|undefined/.test(elements.views.innerHTML));
console.log(
  "Local deck heights, vertical-tape heights and pin-relative tip passed.",
);

const origin = {
  ...defaults,
  compare1: 1,
  refDeck: 0.3,
  refZ: 0.07,
  deck2: -0.5,
  setback: 0.47,
};
const surveyed = convertSurvey(origin, 1);
const measuredPoint = solve(origin).points[2];
for (const cal of [0, 1, 2])
  for (const bMode of [0, 1]) {
    const test = { ...surveyed, cal, bMode };
    solve(test).points[2].forEach((x, i) => near(x, measuredPoint[i]));
    near(result(test).T, result(origin).T);
  }
apply(surveyed);
for (const mode of [1, 2, 3, 4, 5, 0]) {
  elements.obstacle2.value = String(mode);
  elements.form.oninput({ target: { id: "obstacle2" } });
  const study = solve(read());
  study.points[2].forEach((x, i) => near(x, measuredPoint[i]));
  near(study.rows[1].T, solve(origin).rows[1].T);
}
assert.throws(() => solve({ ...surveyed, bc: 100 }));
assert.throws(() => solve({ ...surveyed, b2: 100 }));
near(solve({ ...surveyed, across2: 1 }).points[2][1], -measuredPoint[1]);
near(result(convertSurvey(surveyed, 0)).T, result(origin).T);
for (const sheetType of [0, 1, 2, 3]) {
  const d = { ...example(), sheetType, carDeck: 0.33 };
  const g = solve(d);
  near(solve({ ...d, mode: 1, span: g.sheet }).angle, g.angle);
  apply(d);
  if (sheetType === 1) {
    assert.equal(g.spans.length, 2);
    const move = verticalCase(d, g, g.rows[2], 0);
    assert.ok(
      (move.changes[0] < 0 && move.changes[1] < 0) ||
        move.changes.some((x) => x > 0),
    );
    assert.match(elements.views.innerHTML, /Port sheet/);
    assert.doesNotMatch(elements.views.innerHTML, /Traveller car/);
  }
  assert.ok(
    !/NaN|undefined|Infinity/.test(
      elements.views.innerHTML + elements.results.innerHTML,
    ),
  );
}
console.log(
  "Three-reference survey, cabin obstruction fallbacks, twin sheets, fixed, bridle and traveller checks passed.",
);
const page = fs.readFileSync(__dirname + "/index.html", "utf8");
assert.match(page, /id="safety"/);
assert.match(page, /class="caution"/);
assert.match(page, /class="report-note"/);
assert.match(
  elements.results.innerHTML,
  /Do not size hardware from this report/,
);
console.log("Public and printed safety notices present.");

const poly = { ...defaults, rope: 1, point: 2, shock: 0, snub: 0 };
near(elasticity(poly, 10).extension(3.9), 0.1);
near(elasticity({ ...poly, size1: 3 }, 10).extension(2.8), 0.1);
near(elasticity({ ...poly, rope: 2 }, 10).extension(3.9), 39 / 1900);
for (const rope of [0, 1, 2, 3, 4, 5]) {
  const d = { ...poly, rope };
  if (rope === 3 || rope === 5)
    near(
      elasticity(d, 10).extension(ropeData(d).avg / 10),
      rope === 3 ? 0.55 : 0.3,
    );
  for (const snub of [0, 1, 2]) {
    const c = elasticity({ ...d, snub }, 10);
    for (const t of [0.1, 2, 5, 10, 20]) {
      const x = c.extension(t);
      near(c.force(x), t);
      near(c.work(x), c.main.energy(t) + c.snubber.energy(t));
      near((c.work(x + 1e-6) - c.work(x - 1e-6)) / 2e-6, t);
    }
  }
}
const steadyPoly = result(poly);
near(
  steadyPoly.balance.T * steadyPoly.balance.arm,
  steadyPoly.T * steadyPoly.arm,
);
assert.notEqual(steadyPoly.arm, steadyPoly.balance.arm);
assert.ok(
  result({ ...poly, rope: 2 }).balance.stretch < steadyPoly.balance.stretch,
);
const checkSetup = {
  ...example(),
  direction: 0,
  rope: 1,
  snub: 2,
  lineWLL: 2,
  deckWLL2: 1,
  point: 2,
  returning: 1,
};
const arrest = result(checkSetup);
const checks = componentChecks(checkSetup, arrest);
assert.ok(checks[0].hit && checks.at(-1).hit);
assert.ok(checks.some((c) => !c.limit && !c.hit));
assert.ok(arrest.peakDeck > arrest.lineLoad && arrest.snubberEnergy > 0);
apply(checkSetup);
go(3);
assert.match(elements.results.innerHTML, /How stretch changes leverage/);
assert.equal(read().snub, 2);
findTerms("nylon");
assert.match(elements.terms.innerHTML, /pro-set-3/);
findTerms("zzzzzz");
assert.match(elements.terms.innerHTML, /No matching/);
console.log(
  "Product data, series elasticity, energy, leverage, component limits and glossary passed.",
);

apply({ ...example(), us: 1 });
for (const [textValue, inches] of [
  ["1/2", 0.5],
  ["3/16", 0.1875],
  ["1 1/4", 1.25],
  ["1-1/2", 1.5],
  ["13/32", 13 / 32],
  [".75", 0.75],
]) {
  near(tapeValue(textValue, "mm"), 25.4 * inches);
}
near(tapeValue("6′ 2 1/2″", "m"), 74.5 * 0.0254);
near(tapeValue("-1' 2\"", "m"), -14 * 0.0254);
near(tapeValue("6.5", "m"), 6.5 * 0.3048);
for (const x of [-1.2, 0, 0.02, 4.8, 11, 30])
  assert.ok(Math.abs(tapeValue(tapeText(x, "m"), "m") - x) < 0.0002);
for (const bad of ["1/0", "five", "3..2", "-", "/"])
  assert.ok(!Number.isFinite(tapeValue(bad, "mm")));
for (const d of [example(), checkSetup, { ...poly, shock: 1 }, poly]) {
  const g = solve(d),
    r = g.rows[d.point],
    p = positions(d, g, r);
  near(p[0].T, d.shock ? 0 : r.T);
  if (d.shock) {
    near(p[1].T, r.T);
    near(p[1].x, r.rotation);
  }
  for (const phase of p) {
    const e = g.boom(d.attach, g.angle - phase.x),
      o = g.boom(0),
      q = g.points[d.point];
    const dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
    near(
      Math.cos((phase.pull * Math.PI) / 180),
      (dist(e, o) ** 2 + dist(e, q) ** 2 - dist(o, q) ** 2) /
        (2 * dist(e, o) * dist(e, q)),
    );
  }
  apply(d);
  go(3);
  assert.equal(elements.poses.hidden, false);
  assert.equal(elements.poses.innerHTML.includes("Maximum stretch"), !!d.shock);
  elements.pose0.onclick();
  assert.equal(
    (elements.views.innerHTML.match(/Initial · taut|Initial hold/g) || [])
      .length,
    6,
  );
  elements.pose1.onclick();
  assert.doesNotMatch(
    elements.views.innerHTML + elements.poses.innerHTML,
    /NaN|undefined|Infinity/,
  );
}
apply(example());
go(3);
assert.match(elements.gybe.innerHTML, /Wave-induced yaw/);
apply({ ...example(), direction: 0 });
go(3);
assert.match(elements.poses.innerHTML, /Line went slack/);
elements.pose2.onclick();
assert.match(elements.readout.textContent, /Static balance/);
assert.match(elements.readout.textContent, /Pull/);
go(1);
assert.ok(elements.poses.hidden);
console.log(
  "Fractional US inputs, 3D pull angles, phase selection, slack and steady cases passed.",
);

const slat = { ...example(), direction: 8, wind: 0 };
const slow = solve(slat),
  fast = solve({ ...slat, slatTime: slat.slatTime / 2 });
near(fast.kinetic.E, 4 * slow.kinetic.E);
near(slow.M, 0);
near(slow.rows[2].T, result({ ...slat, wind: 30, speed: 5 }).T);
near(slow.kinetic.E, slow.rows[2].ropeEnergy);
assert.ok(fast.rows[2].T > slow.rows[2].T);
assert.equal(slow.rows[2].history.eq, null);
assert.throws(() => solve({ ...slat, slatTime: 0 }));
assert.throws(() => solve({ ...slat, slatDistance: 0 }));
const monoSlat = { ...slat, boat: 1, shock: 1 };
near(result(monoSlat).T, slow.rows[2].T);
apply(example());
useGybe(8);
go(3);
assert.equal(read().direction, 8);
assert.match(elements.gybe.innerHTML, /Slatting/);
assert.doesNotMatch(elements.poses.innerHTML, /Possible balance/);
assert.doesNotMatch(elements.results.innerHTML, /NaN|undefined|Infinity/);
useGybe(6);
assert.match(elements.gybe.innerHTML, /Dead astern/);
let previous = 0;
for (const direction of [5, 6, 7]) {
  const d = { ...example(), direction, chord: 0 };
  const g = solve(d),
    delta = [5, 15, 30][direction - 5];
  near(g.bearing, 180 + (g.angle * 180) / Math.PI + delta);
  const wind = catWind(d, g.angle, 6, 0);
  near(wind((-delta * Math.PI) / 180, 0), 0);
  assert.ok(wind((-(delta + 1) * Math.PI) / 180, 0) < 0);
  assert.ok(g.M > 0 && g.rows[2].T > previous);
  previous = g.rows[2].T;
  near(g.rows[2].T, result({ ...d, side: 1, car: 0 }).T);
}
console.log(
  "Backed sail alignment, mirrored catches, slatting speed and energy passed.",
);

const reefs = { ...example(), reefCount: 3 };
for (const [i, area] of [52, 41.6, 32.4, 24.4].entries()) {
  const d = { ...reefs, reef: i };
  const set = sailFor(d);
  near(set["area" + i], area);
  near(set.wind, [22, 25, 30, 35][i]);
  const run = solve(d);
  assert.ok(run.rows[2].T > 0);
  near(run.kinetic.bundled, ((52 - area) * run.kinetic.gsm) / 1000);
}
assert.throws(() => solve({ ...reefs, reef: 2, reefH2: 1 }));
near(sailFor({ ...reefs, knownAreas: 1, reef: 2 }).area2, 30);
assert.ok(
  result({ ...reefs, reef: 1, reefWind1: 30 }).T >
    result({ ...reefs, reef: 1, reefWind1: 20 }).T,
);
apply(reefs);
go(3);
assert.match(elements.reefs.innerHTML, /Reef 3/);
apply({ ...reefs, reefCount: 1 });
go(3);
assert.doesNotMatch(elements.reefs.innerHTML, /Reef 2/);
apply(example());
go(3);
assert.equal(elements.reefs.innerHTML, "");
const tight = { ...reefs, direction: 9, preload: 1 };
const opposed = result(tight);

assert.ok(opposed.roll.high.p > tight.preload);
assert.ok(opposed.roll.low.p < tight.preload);
near(opposed.roll.low.m, -opposed.roll.moment);
near(opposed.roll.high.m, opposed.roll.moment);
near(result({ ...tight, rollRise: 0 }).lineLoad, tight.preload);
near(
  result({ ...tight, rollPeriod: 3 }).roll.inertia,
  4 * opposed.roll.inertia,
);
assert.equal(result({ ...tight, preload: 0 }).lineLoad, undefined);
assert.match(result({ ...tight, preload: 0.0001 }).roll.warning, /slack/);
apply(tight);
go(3);
assert.match(elements.results.innerHTML, /Reversing loads/);
assert.doesNotMatch(elements.results.innerHTML, /NaN|undefined|Infinity/);
assert.equal(elements.response.hidden, true);
console.log(
  "Optional reef geometry, per-reef wind, opposing line loads and slack checks passed.",
);

const unmeasured = result({ ...tight, preload: 0 }).roll;
near(unmeasured.pChange, opposed.roll.high.p - tight.preload);
near(unmeasured.sChange, opposed.roll.initial.s - opposed.roll.high.s);
near(
  unmeasured.pChange * opposed.arm + unmeasured.sChange * opposed.roll.b,
  opposed.roll.moment,
);
assert.equal(result({ ...tight, preload: 0, rope: 3 }).roll.pChange, undefined);
apply(reefs);
useGybe(9);
go(3);
assert.match(elements.results.innerHTML, /Estimated change if both lines/);
assert.doesNotMatch(elements.results.innerHTML, /Load and strength checks/);
assert.equal(decode(encode(tight, 3))[1].reefCount, 3);
for (let i = 0; i <= 3; i++) {
  apply({ ...reefs, reefCount: i, reef: i });
  go(3);
  assert.equal(
    (elements.reefs.innerHTML.match(/<button /g) || []).length,
    i ? i + 1 : 0,
  );
}
console.log(
  "Unmeasured preload, roll torque split and all optional reef counts passed.",
);

for (const setup of [
  reefs,
  { ...reefs, wind: 17, bag: 1, snub: 2, returning: 0 },
  { ...reefs, wind: 28, shock: 1, boat: 1 },
  { ...reefs, shock: 0, knownAreas: 1 },
]) {
  const target = result(setup).T;
  const winds = [];
  for (const i of [1, 2, 3]) {
    const input = { ...setup, reef: i };
    const w = equivalentWind(input, target);
    assert.ok(w > 0 && Number.isFinite(w));
    const check = result({ ...input, ["reefWind" + i]: w });
    assert.ok(Math.abs(check.T / target - 1) < 1.1e-6);
    if (!setup.shock) {
      const x = sailFor(input);
      const expected =
        setup.wind *
        Math.sqrt((setup.area0 * setup.arm0) / (x["area" + i] * x["arm" + i]));
      assert.ok(Math.abs(w - expected) < 0.0001);
    }
    winds.push(w.toFixed(2));
  }
  console.log("Equivalent wind", setup.wind, target, winds);
}
const matchInput = { ...reefs, reef: 2 };
const sameTarget = result(reefs).T;
near(
  equivalentWind(matchInput, sameTarget),
  equivalentWind({ ...matchInput, reefWind2: 100 }, sameTarget),
);
assert.equal(equivalentWind({ ...matchInput, drive: 1 }, sameTarget), null);
assert.equal(equivalentWind({ ...matchInput, direction: 9 }, sameTarget), null);
assert.equal(equivalentWind({ ...matchInput, wind: 0 }, 0), null);
assert.equal(
  equivalentWind(
    { ...matchInput, shock: 0, wind: 300 },
    result({ ...reefs, shock: 0, wind: 300 }).T,
  ),
  null,
);
apply(matchInput);
go(3);
assert.match(elements.reefs.innerHTML, /Same load at/);
assert.match(elements.reefs.innerHTML, /22.0 kn apparent/);
near(read().reefWind2, matchInput.reefWind2);
apply(tight);
go(3);
assert.doesNotMatch(elements.reefs.innerHTML, /Same load at/);
console.log(
  "Equivalent wind verification, steady reference, preserved inputs and unavailable cases passed.",
);

// Force, torque and mass must use separate conversions even when labels coincide.
const savedForces = {
  ...reefs,
  us: 0,
  lineWLL: 0.980665,
  preload: 0.980665,
  deckWLL2: 1.96133,
  moment: 2.941995,
};
apply(savedForces);
go(3);
near(Number(elements.lineWLL.value), 100);
near(Number(elements.deckWLL2.value), 200);
near(Number(elements.moment.value), 300);
assert.equal(amount(0.980665, "kN"), "100.0 kg");
assert.equal(amount(2.941995, "kN·m"), "300.0 kg·m");
near(factor("kg"), 1);
const metricT = result(read()).T;
const verifyLabels = (unit) => {
  findTerms("");
  const html = [
    "results",
    "loadUnits",
    "ropeInfo",
    "gybe",
    "views",
    "poses",
    "reefs",
    "response",
    "terms",
    "readout",
  ]
    .map((k) => elements[k]?.innerHTML || elements[k]?.textContent)
    .join(" ");
  assert.doesNotMatch(html, /\bkN\b|\blbf\b|[Nn]ewton/);
  assert.ok(elements.reefs.innerHTML.includes(" " + unit));
  assert.ok(elements.poses.innerHTML.includes(" " + unit));
};
verifyLabels("kg");
elements.us.value = "1";
changeUnits();
near(factor("kg"), 1 / 0.45359237);
assert.equal(amount(0.980665, "kN"), "220.5 lb");
assert.equal(amount(2.941995, "kN·m"), "2170 lb·ft");
near(result(read()).T, metricT);
near(read().lineWLL, 0.980665);
verifyLabels("lb");
elements.preload.value = "100";
near(read().preload, 0.44482216152605);
elements.us.value = "0";
changeUnits();
near(read().preload, 0.44482216152605);
near(read().lineWLL, 0.980665);
near(decode(encode(read(), 3))[1].deckWLL2, 1.96133);
assert.doesNotMatch(page.split("<script>")[0], /\bkN\b|\blbf\b|[Nn]ewton/);
console.log(
  "Load labels, input conversions, saved ratings and unchanged solver results passed.",
);

const chartCase = {
  ...reefs,
  lineWLL: 1.3,
  blockWLL: 2.5,
  boomWLL: 2,
  deckWLL2: 2.4,
  inlineWLL: 1.6,
  tws: 30,
  beforeKn: 8,
  afterKn: 2,
};
assert.deepEqual(slowdown(chartCase), { before: 22, after: 28 });
assert.equal(slowdown({ ...chartCase, afterKn: 0 }).after, 30);
assert.ok(slowdown({ ...chartCase, beforeKn: 32 }).error);
assert.ok(slowdown({ ...chartCase, afterKn: 9 }).error);
assert.equal(slowdown({ ...chartCase, tws: 0 }), null);
assert.match(slowPanel(chartCase), /28.0 kn AWS/);
for (const i of [0, 1, 2, 3])
  for (const w of [11, 22, 35]) {
    const p = windPoint(chartCase, i, w),
      r = result({ ...chartCase, reef: i, [i ? "reefWind" + i : "wind"]: w });
    near(p.line, r.lineLoad);
    near(p.deck, r.peakDeck);
    assert.ok(p.deck > p.line);
  }
const directChart = { ...chartCase, returning: 0 };
const directPoint = windPoint(directChart, 0, 22);
near(directPoint.deck, directPoint.line);
assert.equal(
  windLimits(chartCase, false).filter((v) => v.plot === "deck").length,
  2,
);
assert.ok(windLimits(chartCase, true).some((v) => v.breaking));
assert.ok(!windLimits(chartCase, false).some((v) => v.breaking));
assert.ok(!windLimits(directChart, true).some((v) => v.plot === "deck"));
assert.equal(
  windPoint({ ...chartCase, snub: 1, cap: 1, travel: 1, sref: 0.001 }, 0, 20),
  null,
);
const brokenPlot = windPlot(
  [[{ line: 1 }, null, { line: 2 }]],
  "line",
  [],
  2,
  1,
  480,
);
assert.match(brokenPlot, /d="M[0-9. ]+M/);
assert.doesNotMatch(brokenPlot, /NaN|undefined|Infinity/);
apply(chartCase);
go(3);
fillWind(currentWind(), true);
assert.equal(currentWind().data.length, 4);
assert.match(elements.windGraph.innerHTML, /Turning block/);
assert.match(elements.windPlots.innerHTML, /Preventer tension in kg/);
assert.match(elements.windValues.innerHTML, /excess/);
elements.windSlider.value = "30";
elements.windSlider.oninput();
assert.equal(elements.windAt.textContent, "30 kn");
apply({ ...directChart, us: 1 });
fillWind(currentWind(), true);
assert.match(elements.windPlots.innerHTML, /Preventer tension in lb/);
assert.doesNotMatch(elements.windPlots.innerHTML, /Turning block/);
apply(tight);
assert.equal(currentWind(), null);
const cameraRoll = result({
  ...tight,
  rollMethod: 1,
  horizonRise: tight.rollRise,
  horizonWidth: Math.sqrt(tight.beam ** 2 - tight.rollRise ** 2),
});
near(cameraRoll.roll.moment, opposed.roll.moment);
console.log(
  "Wind curves, component ratings, unit switch, slowdown, gaps and camera roll passed.",
);
{
  const old = { ...defaults, port: 2, star: 3 };
  for (const k of [
    "trackWidthMode",
    "trackHeightMode",
    "trackWidth",
    "pivotRise",
    "verticalGap",
  ])
    delete old[k];
  const saved = decode(encode(old, 3))[1];
  near(saved.trackWidth, 5);
  near(solve(saved).sheet, solve({ ...defaults, port: 2, star: 3 }).sheet);
  const d = example(),
    g = solve(d),
    lead = sheetLead(heights(d), g);
  near(g.angle, solve({ ...d, mode: 0 }).angle);
  near(g.car[2], 0.85);
  near(g.sheet, d.span);
  near(lead.drop, 1.325);
  near(lead.down ** 2 + lead.cross ** 2 + lead.aft ** 2, 1);
  near(lead.arm, result({ ...d, direction: 9 }).roll.b);
  for (const change of [
    { trackHeightMode: 2, verticalGap: 1.325, pivotRise: 0.45 },
    { trackHeightMode: 0, tz: 0.85, carDeck: 0 },
    { trackWidthMode: 0, port: 2.7, star: 2.7 },
    { car: 3, custom: 5.4 },
    { side: 1, car: 0 },
  ]) {
    const other = solve({ ...d, ...change });
    near(other.car[2], g.car[2]);
    near(other.angle, g.angle);
    near(other.rows[2].T, g.rows[2].T);
  }
  const flat = {
    ...defaults,
    tipMethod: 1,
    tipDiff: 0,
    rig: 1,
    offset: 0,
    car: 1,
    tx: defaults.setback + defaults.block,
  };
  near(sheetLead(heights(flat), solve(flat)).angle, 90);
  assert.throws(() => solve({ ...d, span: 1 }), /shorter/);
  assert.throws(() => solve({ ...d, pivotRise: 1.5 }), /below/);
  assert.throws(() => solve({ ...d, car: 3, custom: 6 }), /beyond/);
  solve({ ...d, mode: 0, sheetType: 2, pivotRise: 3, verticalGap: 0 });
  apply(d);
  go(3);
  assert.match(elements.sheetLead.innerHTML, /Prevented span/);
  elements.us.value = "1";
  changeUnits();
  near(read().span, d.span);
  console.log(
    "Traveller stops, vertical and prevented spans, lead components, pivot references and units passed.",
  );
}

{
  const change = (id, value) => {
    const target = elements[id];
    target.value = String(value);
    elements.form.oninput({ target });
  };
  const label = (id) => elements[id].closest("label");
  const wording = (id, pattern) =>
    assert.match(label(id).firstChild.nodeValue, pattern, id);
  const shown = (...ids) =>
    ids.forEach((id) =>
      assert.ok(!label(id).hidden, id + " should be visible"),
    );
  const hidden = (...ids) =>
    ids.forEach((id) => assert.ok(label(id).hidden, id + " should be hidden"));
  apply(example());
  go(2);
  wording("span", /Mainsheet attachment to Car pivot/i);
  wording("verticalGap", /Track top/);
  change("trackHeightMode", 2);
  wording("verticalGap", /Pivot to boom/);
  wording("pivotRise", /diagram only/);
  change("trackHeightMode", 0);
  change("mount", 1);
  wording("tz", /above roof/);
  wording("carDeck", /Roof vs deck at mast front/);
  change("trackWidthMode", 0);
  shown("port", "star");
  hidden("trackWidth");
  change("car", 3);
  shown("custom");
  change("sheetType", 1);
  change("leg", 0);
  wording("span", /Mainsheet attachment to Port block/i);
  hidden("trackWidth", "car", "custom", "pivotRise", "fixedY");
  change("leg", 1);
  wording("span", /Mainsheet attachment to Starboard block/i);
  change("sheetType", 2);
  wording("span", /Mainsheet attachment to Fixed block/i);
  change("sheetType", 3);
  wording("span", /Mainsheet attachment to Bridle apex/i);
  wording("tx", /Bridle apex/);
  wording("tz", /Bridle apex/);
  change("mode", 0);
  hidden("span", "leg");
  shown("offset");
  apply(example());
  change("refType", 1);
  wording("cal", /bow mark/);
  wording("baseline", /bow mark/);
  wording("f2", /Bow mark/);
  change("obstacle2", 4);
  for (const id of ["m2", "b2", "f2"]) wording(id, /raised target/);
  change("obstacle2", 2);
  hidden("b2", "lift2");
  shown("level2", "m2", "f2");
  wording("f2", /to fitting/);
  change("obstacle2", 5);
  hidden("m2", "b2", "f2");
  shown("x2", "y2");
  change("level2", 0.712);
  assert.match(elements.location2.textContent, /0\.71 m/);
  change("side", 1);
  wording("across2", /port/);
  apply({ ...defaults, rig: 1, side: 1 });
  wording("y2", /\+ port/);
  hidden("separation");
  change("hm2", 1);
  shown("separation", "upper2");
  hidden("deck2", "z2");
  change("returning", 0);
  hidden("blockWLL", "winchWLL");
  wording("point", /tied off/);
  change("snub", 1);
  wording("snubWLL", /Device/);
  shown("travel");
  hidden("snubLen");
  change("snub", 2);
  wording("snubWLL", /Nylon/);
  hidden("travel");
  shown("snubLen");
  apply(example());
  change("reefCount", 3);
  change("reef", 2);
  wording("wind", /Full main · apparent wind/);
  wording("maxOut", /Reef 2/);
  change("knownAreas", 1);
  hidden("reefH1");
  shown("area1");
  assert.doesNotMatch(elements.reefGuide.textContent, /tack rise/);
  change("reefCount", 0);
  hidden("reefWind1", "area1");
  wording("wind", /Apparent wind speed/);
  useGybe(9);
  hidden("wind", "slatTime", "horizonRise");
  shown("rollRise", "rollPeriod");
  change("rollMethod", 1);
  hidden("rollRise");
  shown("horizonRise");
  useGybe(8);
  hidden("rollRise", "horizonRise", "wind");
  shown("slatTime", "slatDistance");
  useGybe(6);
  shown("wind");
  hidden("slatTime", "rollPeriod");
  change("massMode", 0);
  hidden("spar", "build");
  shown("rootMass");
  change("massMode", 1);
  change("spar", 2);
  wording("density", /Required wood/);
  change("cloth", 2);
  wording("gsm", /Required cloth/);
  console.log(
    "Context labels, field visibility, fitting elevation and mode transitions passed.",
  );
}

{
  const single = newSetup(),
    all = { ...single, compare0: 1, compare1: 1, compare3: 1 };
  const g = solve(single);
  assert.deepEqual(g.rows.map(Boolean), [false, false, true, false]);
  assert.deepEqual(g.points.map(Boolean), [false, false, true, false, true]);
  for (const side of [0, 1]) {
    const measured = { ...all, side, car: side ? 0 : 2 };
    const rig = solve(measured),
      deck = solve({
        ...measured,
        direct0: 0,
        direct1: 0,
        direct2: 0,
        direct3: 0,
      });
    for (let i = 0; i < 4; i++) {
      rig.points[i].forEach((v, j) =>
        assert.ok(
          Math.abs(v - deck.points[i][j]) < 0.0001,
          v + " vs " + deck.points[i][j],
        ),
      );
      assert.ok(Math.abs(rig.rows[i].T - deck.rows[i].T) < 0.001);
    }
  }
  const invalid = { ...single, legSpan1: 0.1, m1: 100, drop1: 4 };
  near(result(invalid).T, result(single).T);
  assert.throws(() => solve({ ...invalid, compare1: 1 }), /Midships cleat/);
  assert.throws(() => solve({ ...single, legSpan2: 1 }), /straight distances/);
  const stopped = { ...single, returning: 0 };
  apply(stopped);
  go(2);
  assert.ok(elements.fitting4.hidden);
  assert.ok(
    !elements.directGroup2.hidden &&
      elements.directGroup0.hidden &&
      elements.fitting0.hidden,
  );
  assert.match(elements.directLocation2.textContent, /forward/);
  assert.doesNotMatch(elements.views.innerHTML, /NaN|undefined|Infinity/);
  apply({ ...single, rig: 0 });
  assert.equal(elements.fitting0.hidden, false);
  assert.match(elements.fittingTitle0.textContent, /shroud check only/);
  apply({ ...single, compare1: 1 });
  pick(1);
  const p = decode(encode(read(), 3))[1];
  assert.equal(p.point, 1);
  assert.deepEqual(solve(p).rows.map(Boolean), [false, true, true, false]);
  go(3);
  assert.doesNotMatch(elements.results.innerHTML, /NaN|undefined|Infinity/);
  console.log(
    "Direct boom tapes, resisting lead, optional fittings, shroud-only survey and saved comparisons passed.",
  );
}
{
  const previous = { ...example(), point: 1 };
  for (const k of Object.keys(previous))
    if (/^(compare|direct|legSpan|pinSpan|drop)\d$/.test(k)) delete previous[k];
  const restored = decode(encode(previous, 2))[1];
  assert.deepEqual(solve(restored).rows.map(Boolean), [
    false,
    true,
    false,
    false,
  ]);
  near(solve(restored).rows[1].T, solve({ ...example(), point: 1 }).rows[1].T);
  apply({ ...newSetup(), compare1: 1 });
  elements.legSpan1.value = "";
  elements.compare1.checked = false;
  elements.form.oninput({ target: elements.compare1 });
  near(result(read()).T, result(newSetup()).T);
  const raw = { ...newSetup(), compare1: 1, direct1: 0, returning: 0 };
  const mixed = solve(raw);
  near(mixed.rows[2].T, solve({ ...raw, compare1: 0 }).rows[2].T);
  assert.equal(mixed.points[4], null);
  assert.equal(mixed.rows[0], null);
  assert.equal(mixed.rows[3], null);
  apply(raw);
  elements.us.value = "1";
  changeUnits();
  near(solve(read()).rows[1].T, mixed.rows[1].T);
  near(solve(read()).rows[2].T, mixed.rows[2].T);
  console.log(
    "Legacy surveys, deselected incomplete input, mixed methods and US route comparisons passed.",
  );
}

{
  const d = newSetup(),
    g = solve(d);
  assert.ok(g.twoPositions);
  assert.ok(g.tipChoices[0] > g.tipChoices[1]);
  elements.branch.options = [{}, {}];
  elements.mode.options = [{}, {}];
  for (const branch of [0, 1]) {
    const input = { ...d, branch };
    apply(input);
    go(2);
    const state = solve(input);
    near(state.boom(d.L)[1], g.tipChoices[branch]);
    assert.equal(elements.branchHelp.hidden, false);
    assert.ok(
      elements.branch.options[branch].textContent.includes(
        amount(g.tipChoices[branch], "m", 3),
      ),
    );
  }
  apply({ ...d, us: 1 });
  assert.ok(
    elements.branch.options[0].textContent.includes(
      amount(g.tipChoices[0], "m", 3),
    ),
  );
  apply({ ...d, mode: 0 });
  assert.ok(elements.branchHelp.hidden);
  assert.match(elements.spanHelp.textContent, /sideways/);
  apply({ ...d, sheetType: 1, leg: 0 });
  assert.match(elements.mode.options[1].textContent, /port block/);
  apply({ ...d, sheetType: 3 });
  assert.match(elements.spanHelp.textContent, /bridle/);
  apply({ ...d, span: 0 });
  assert.ok(elements.branchHelp.hidden);
  assert.doesNotMatch(page, /locate the prevented boom/i);
  console.log(
    "Both boom tip choices, unit changes and setup-specific tape instructions passed.",
  );
}
{
  const page = fs.readFileSync(__dirname + "/platino.html", "utf8");
  const js = page.split("<script>")[1].split("</script>")[0];
  const simulation = (hash) => {
    const nodes = {},
      getElementById = (id) => (nodes[id] ??= {});
    const scope = new Function(
      "document",
      "location",
      js.slice(0, js.lastIndexOf("draw()")) +
        ";return {draw,lead,controls,mult,lagoon450,modelAt:()=>{const a=asin(value(`tip`)/reach);return lead(value(`x`),value(`wide`),baseDrop,value(`r`)*ratio,a)}}",
    )({ getElementById }, { hash });
    for (const [id, , , , , v] of scope.controls) getElementById(id).value = v;
    scope.draw();
    return { ...scope, nodes };
  };
  for (const side of [0, 1]) {
    const d = {
      ...newSetup(),
      side,
      car: side ? 0 : 2,
      compare0: 1,
      compare1: 1,
      compare3: 1,
    };
    apply(d);
    const url = new URL(
      elements.study.href,
      "https://nfbr.net/boom-preventer/",
    );
    const {
      nodes,
      lead,
      mult,
      draw,
      modelAt,
      lagoon450: studyRef,
    } = simulation(url.hash);
    assert.deepEqual(studyRef, lagoon450);
    const g = solve(d),
      rig = JSON.parse(new URLSearchParams(url.hash.substring(1)).get("rig"));
    assert.equal(rig.length, 4);
    for (const [i, ...data] of rig) near(lead(...data).arm, g.rows[i].arm);
    assert.match(nodes.own.innerHTML, /Forward cleat/);
    near(mult(90), 1);
    near(mult(30), 2);
    near(lead(4, 2, 0, 4, 0).t, 100);
    near(lead(4, 2, 2, 4, 0).t, 100 * Math.SQRT2);
    assert.equal(lead(4, 0, 1, 4, 0).t, null);
    assert.equal(lead(4, -1, 0, 4, 0).t, null);
    const ref = solve(lagoonSetup());
    near(modelAt().arm, ref.rows[1].arm);
    assert.match(nodes.insight.textContent, /kg.*kg/);
    nodes.units.onclick();
    assert.match(nodes.insight.textContent, /lb/);
    const bowRow = () => nodes.numbers.innerHTML.split("<tr>").at(-1);
    const initialBow = bowRow();
    assert.match(initialBow, /Monohull · bow cleat.*lb/);
    for (const id of ["deck", "spar"])
      assert.match(nodes[id].innerHTML, /Mono bow/);
    assert.match(nodes.plan.innerHTML, /Monohull bow cleat/i);
    const cleatX = nodes.plan.innerHTML.match(/<circle cx="([^"]+)"[^>]*fill="#7040a0"/);
    near((Number(cleatX[1]) - 12) / (432 - 12), 0.15);
    assert.match(nodes.settingSource.textContent, /15% of the hull length aft of the bow/);
    nodes.bow.onclick();
    assert.equal(bowRow(), initialBow);
    assert.equal(nodes.xPlot.value, -4.55);
    near(modelAt().arm, ref.rows[2].arm);
    nodes.rPlot.value = 3;
    nodes.rPlot.oninput();
    near(nodes.r.value, 3);
    assert.notEqual(bowRow(), initialBow);
    nodes.tip.value = 6.7;
    nodes.x.value = 2;
    draw();
    assert.match(nodes.insight.textContent, /neither preventer/i);
    for (const id of ["plan", "deck", "spar", "angle", "numbers"])
      assert.doesNotMatch(nodes[id].innerHTML, /NaN|undefined|Infinity/);
  }
  assert.ok(!simulation("#rig=oops").nodes.own.innerHTML);
  console.log(
    "Platino angle ratios, 3D moments, graph controls, non-resisting leads and estimator import passed.",
  );
}

{
  const d = lagoonSetup();
  apply(d);
  go(2);
  for (const [k, label] of Object.entries({
    L: "Estimated",
    area0: "Published",
    attach: "Assumed",
    span: "Calculated",
  }))
    assert.equal(sourceFor(read(), k), label);
  assert.equal(read().measured, undefined);
  toggleMeasured("L");
  assert.equal(sourceFor(decode(encode(read(), 2))[1], "L"), "Measured");
  elements.us.value = "1";
  changeUnits();
  assert.equal(sourceFor(read(), "L"), "Measured");
  elements.us.value = "0";
  changeUnits();
  elements.L.value = "6.95";
  elements.form.oninput({ target: elements.L });
  assert.equal(sourceFor(read(), "L"), "Edited");
  console.log(
    "Lagoon value sources, confirmation, links, unit switching and edits passed.",
  );
}

{
  const d = {
    ...lagoonSetup(),
    strengthMode: 1,
    bareBreak: 20,
    boomEnd: 1,
    boomEndKeep: 85,
    tailEnd: 2,
    tailEndKeep: 60,
    joinEnd: 4,
    wearMode: 2,
    wearKeep: 75,
  };
  const value = (opt) => componentChecks({ ...d, ...opt }, { lineLoad: 10 })[1];
  near(value({}).limit, 9);
  assert.ok(value({}).hit);
  near(value({ joinEnd: 2, joinEndKeep: 50 }).limit, 7.5);
  near(value({ wearMode: 1 }).limit, 12);
  for (const key of [
    "bareBreak",
    "tailEnd",
    "boomEndKeep",
    "wearMode",
    "wearKeep",
    "joinEnd",
  ])
    assert.equal(value({ [key]: 0 }).limit, 0);
  assert.equal(value({ strengthMode: 0, installedBreak: 17 }).limit, 17);
  apply(d);
  go(2);
  near(componentChecks(decode(encode(read(), 2))[1], {})[1].limit, 9);
  assert(!windLimits(d, false).some((v) => v.breaking));
  assert(windLimits(d, true).some((v) => v.limit === 9));
  elements.tailEnd.value = "1";
  elements.form.oninput({ target: elements.tailEnd });
  assert.equal(read().tailEndKeep, 0);
  const old = encode({ ...d, boat: 1 }, 1);
  mockWindow.location.hash = old;
  restore();
  go(2);
  assert.equal(read().boat, 0);
  assert.equal(mockWindow.location.hash, old);
  mockWindow.location.hash = "";
  const chart = windPlot(
    [
      [{ line: 0 }, { line: 1 }],
      [{ line: 0 }, { line: 0.8 }],
    ],
    "line",
    windLimits(d, true),
    1,
    1,
    320,
  );
  assert.match(chart, /Full main/);
  assert.match(chart, /Reef 1/);
  assert.match(chart, /Est. break/);
  assert.match(chart, /Apparent wind/);
  console.log(
    "Termination and wear retention, legacy hull isolation and in-graph labels passed.",
  );
}
{
  const s = tight.beam * 0.7;
  near(
    result({ ...tight, rollSpan: s, rollRise: 0.7 * tight.rollRise }).lineLoad,
    result(tight).lineLoad,
  );
  assert(
    !Number.isFinite(
      solve({ ...tight, rollSpan: 0.3, rollRise: 0.5 }).rows[tight.point]
        .lineLoad,
    ),
  );
  const d = lagoonSetup();
  apply(d);
  go(2);
  const { tapePath, guideFor } = new Function(
    "document",
    "window",
    source + ";return {tapePath,guideFor}",
  )(document, mockWindow);
  const g = solve(d),
    h = heights(d);
  for (const k of [
    "block",
    "attach",
    "L",
    "span",
    "verticalGap",
    "trackWidth",
    "pivotRise",
    "legSpan1",
    "drop1",
    "pinSpan2",
    "legSpan2",
    "beam",
    "setback",
    "z",
    "x2",
    "y2",
    "tipDiff",
    "z1",
    "deck1",
  ]) {
    const [a, b] = tapePath(k, h, g);
    near(Math.hypot(...a.map((v, i) => v - b[i])), Math.abs(d[k]));
    assert(guideFor(k, d));
  }
  for (const [k, u] of Object.entries(defaults))
    if (guideFor(k, d)) {
      const { x, y, v, a, b } = guideFor(k, d);
      assert([x, y, v].every(Number.isFinite) && a && b, k);
    }
  console.log(
    "Roll point spacing and diagram distances match the catamaran inputs.",
  );
}

{
  const d = { ...lagoonSetup(), returning: 0, deckTie: 1 },
    ref = ropeData(d).avg;
  const at = (patch) =>
    componentChecks({ ...d, ...patch }, { lineLoad: 0 })[1].limit;
  assert.equal(d.reference, "450F");
  assert.equal(d.strengthMode, 2);
  near(ref, 3900 * 0.00980665);
  near(at({}), ref * 0.5);
  near(at({ deckTie: 2 }), ref * 0.5);
  near(at({ boomTie: 2, deckTie: 2 }), ref);
  near(at({ deckTie: 3 }), (ref * 40) / 90);
  near(at({ boomTie: 4 }), ref * 0.5);
  near(at({ sunHistory: 2 }), ref * 0.5 * 0.65);
  for (const patch of [
    { sunHistory: 0 },
    { sunHistory: 3 },
    { boomTie: 0 },
    { deckTie: 6 },
    { returning: 1 },
    { extraTie: 2 },
    { rope: 0 },
    { rope: 2, sunHistory: 2 },
  ])
    assert.equal(at(patch), 0);
  for (const [rope, factor] of [
    [2, 0.35],
    [3, 0.5],
    [4, 0.2],
    [5, 0.5],
  ]) {
    const line = ropeData({ ...d, rope });
    near(at({ rope }), (line.minimum || line.avg) * factor);
  }
  apply(d);
  go(2);
  assert.match(elements.quickLine.textContent, /Bowline at both ends/);
  assert.match(elements.lossRead.textContent, /1950.*2681/);
  assert.equal(elements.bareBreak.closest("label").hidden, true);
  assert.equal(elements.boomEndKeep.closest("label").hidden, true);
  apply({ ...d, us: 1, sunHistory: 2 });
  assert.match(elements.lossRead.textContent, /lb/);
  near(at(decode(encode(read(), 2))[1]), ref * 0.5 * 0.65);
  near(result(d).lineLoad, result({ ...d, sunHistory: 2 }).lineLoad);
  const old = { ...d, strengthMode: 0, installedBreak: 16 };
  for (const key of ["boomTie", "deckTie", "extraTie", "sunHistory"])
    delete old[key];
  near(at(upgrade(old)), 16);
  mockWindow.location.hash = "#lagoon450f";
  restore();
  assert.equal(read().boomTie, 1);
  assert.equal(read().reference, "450F");
  console.log(
    "Lagoon defaults, knot types, eye splice basis, UV scenario, unknowns and legacy ratings passed.",
  );
}

{
  const d = lagoonSetup(),
    q = ropeData(d).avg / 4;
  near(q, 0.00980665 * 975);
  assert(!reachedQuarter(d, q * 0.999));
  assert(reachedQuarter(d, q));
  assert(!reachedQuarter({ ...d, rope: 0 }, q));
  assert.match(
    linePanel({ ...d, lineWLL: q * 0.5 }, q * 0.6),
    /working load limit reached/,
  );
  assert(windLimits(d, false).some((v) => v.advisory));
  assert(
    !windLimits({ ...d, returning: 1 }, true).some(
      (v) => v.advisory && v.plot === "deck",
    ),
  );
  const v = waveInputs({ ...d, waveMode: 1 });
  near(v.waveInfo.trueWind, 37);
  near(v.waveInfo.straight, 32);
  near(
    Math.hypot(
      v.wind * Math.cos(v.waveInfo.bearing) - 5,
      v.wind * Math.sin(v.waveInfo.bearing),
    ),
    37,
  );
  near(waveInputs({ ...d, waveMode: 1, catchSpeed: 0 }).wind, 37);
  assert.throws(() => waveInputs({ ...d, waveMode: 1, catchSpeed: 13 }));
  mockWindow.location.hash = "#broach";
  restore();
  fillWind(currentWind(), true);
  assert.equal(read().reef, 0);
  near(currentWind().raw.wind, v.wind);
  assert.match(elements.windPlots.innerHTML, /25% warning/);
  console.log(
    "Rope advisory, separate working limits and downwind broach passed.",
    v.wind,
  );
}

{
  const d = lagoonSetup();
  assert.equal(d.point, 1);
  assert.equal(d.returning, 1);
  assert.equal(d.deckTie, 0);
  const g = solve(d),
    r = g.rows[1];
  assert(g.rows[2] && g.points[4]);
  assert(r.peakDeck > r.lineLoad && r.peakDeck <= 2 * r.lineLoad);
  apply(d);
  go(3);
  fillWind(currentWind(), true);
  assert.match(elements.loadPair.innerHTML, /Midships cleat load/);
  assert(elements.loadPair.innerHTML.includes(amount(r.peakDeck, "kN", 1)));
  assert(elements.loadPair.innerHTML.includes(amount(r.lineLoad, "kN", 1)));
  assert.match(elements.windPlots.innerHTML, /Midships cleat load/);
  assert.match(elements.gybe.innerHTML, /Cleat /);
  apply({ ...d, deckWLL1: r.peakDeck * 0.99, us: 1 });
  assert.match(elements.loadPair.innerHTML, /Cleat limit reached/);
  assert.match(elements.loadPair.innerHTML, /lb/);
  apply({ ...d, point: 2, returning: 0, compare2: 0 });
  assert.match(elements.loadPair.innerHTML, /Forward cleat load/);
  assert.doesNotMatch(elements.loadPair.innerHTML, /winch|Midships/);
  console.log(
    "Midships winch return, line and cleat peaks, limits and direct tie-off passed.",
  );
}

mockWindow.location.hash = "#midships";
restore();
assert.equal(read().point, 1);
assert.equal(read().returning, 1);
assert.match(elements.loadPair.innerHTML, /Midships cleat load/);
assert.equal(read().waveMode, 0);

{
  const before = read();
  for (const step of [1, 2, 3]) {
    go(step);
    assert.equal(elements.sheetBar.hidden, step !== 2);
  }
  assert.deepEqual(read(), before);
  assert.match(page, /aria-labelledby="fieldTitle"/);
  assert.match(page, /id="sheetBar" hidden/);
  console.log("Measurement sheet placement and setup persistence passed.");
}

{
  const saved = mockWindow.localStorage.getItem("nfbr.boom.v3");
  mockWindow.location.hash = "#onboard";
  restore();
  const d = read(), g = solve(d);
  assert.equal(elements.shortSheet.hidden, false);
  {
    const taut = {...d, shock:2, drive:0, direction:6, energyMode:0, speed:0, chord:0};
    const line = input => solve(input).rows[input.point];
    const r = line(taut);
    const slow = r.flip(0.6), rapid = r.flip(0.3);
    for (const seconds of [0.6, 0.3]) {
      for (const limit of [0, 0.05, 0.10, 0.25]) {
        const run = r.coupled(seconds, limit);
        const fine = r.coupled(seconds, limit, 2);
        assert.ok(run.peak.T > 0 && run.peak.t <= taut.flipTime + 1);
        assert.ok(Math.abs(run.peak.T - fine.peak.T) < 0.002);
        assert.ok(run.drop >= 0 && run.drop <= limit + 1e-9);
        assert.equal(run.hit, limit > 0);
        assert.ok(run.travel > 0 && run.gap > 0);
      }
    }
    for (const law of [0,1,2]) for (const seconds of [0.6,0.3]) {
      const run=r.coupled(seconds,0.1,1,law);
      const fine=r.coupled(seconds,0.1,2,law);
      assert.ok(!run.reason && !fine.reason);
      assert.ok(Math.abs(run.peak.T-fine.peak.T)<0.001);
      near(run.samples[0].aws,22);
      near(run.samples[0].incidence,15);
      near(run.samples.at(-1).fill,1);
      near(run.samples.at(-1).t,1.6);
      assert.ok(run.samples.some(s=>s.t===run.peak.t && s.T===run.peak.T));
      assert.ok(run.worst<0.1 && run.samples.every(s=>Number.isFinite(s.energy.residual)));
      assert.ok(run.samples.at(-1).energy.prescribed>0);
    }
    const pressure = (input, law=1, refinement=1) =>
      line({...taut,...input}).coupled(null,0.1,refinement,law);
    for (const law of [0,1,2]) {
      const run=pressure({},law), fine=pressure({},law,2);
      assert.ok(run.inverted>0 && run.maxSpeed>0 && run.maxImpulse>0);
      assert.ok(Math.abs(run.inverted-fine.inverted)<0.002);
      assert.ok(Math.abs(run.peak.T-fine.peak.T)<0.01);
      assert.ok(run.worst<0.1 && run.samples.every(s=>s.energy.prescribed===0));
      assert.ok(run.samples.some(s=>s.energy.elastic>0 && s.energy.flip>0));
    }
    const predicted=pressure({});
    near(pressure({flipTime:2,flipSpread:0}).inverted,predicted.inverted);
    near(pressure({flipTime:2,flipSpread:0}).peak.T,predicted.peak.T);
    assert.equal(pressure({gybeWindow:0.5}).inverted,null);
    assert.ok(pressure({depthPct:0}).reason);
    assert.ok(pressure({airShare:50}).inverted>predicted.inverted);
    assert.ok(pressure({clothDamp:5}).inverted>predicted.inverted);
    assert.ok(pressure({snapEnergy:20}).inverted>predicted.inverted);
    const later=pressure({turnRate:30,gybeWindow:3});
    assert.ok(later.peak.t>1.6 && later.peak.t<3 && later.peak.T>6);
    console.log("Pressure-driven reversal, energy, convergence and incomplete runs passed.");
    const straight=line({...taut,turnRate:0,airShare:0}).coupled(0.6,0.1,1,1);
    near(straight.added,0);
    near(straight.samples.at(-1).aws,22);
    const shifted=line({...taut,turnRate:0,shiftRate:15}).coupled(0.6,0.1,1,1);
    const turning=r.coupled(0.6,0.1,1,1);
    near(shifted.samples.at(-1).aws,turning.samples.at(-1).aws);
    assert.notEqual(shifted.peak.T,turning.peak.T);
    const baseline = r.coupled(0.6);
    assert.ok(baseline.drop > baseline.peak.down);
    assert.ok(baseline.travel > r.coupled(0.6,0).travel);
    const preloaded = line({...taut,linePreload:0.25}).coupled(0.6);
    assert.ok(preloaded.support > baseline.support && preloaded.peak.T >= 0.25);
    assert.match(line({...taut,linePreload:0.25,chord:0.1}).coupled(0.6).reason,/free travel/);
    const slackSheet = line({...taut,sheetPull:0}).coupled(0.6);
    assert.ok(slackSheet.support < baseline.support);
    assert.notEqual(slackSheet.peak.T, baseline.peak.T);
    assert.notEqual(line({...taut,sheetGive:100}).coupled(0.6).peak.T, baseline.peak.T);
    console.log("Coupled boom motion, restraint, preload and time step checks passed.");
    assert.ok(rapid.slack && rapid.peak.t > rapid.first.t);
    assert.ok(rapid.peak.T > rapid.first.T && rapid.peak.x < Math.PI/180);
    assert.notEqual(slow.peak.T, rapid.peak.T);
    for (const chord of [0, 0.3]) {
      const flat = line({...taut, chord, depthPct:0, twistDeg:0});
      near(flat.flip(0.6).first.T, flat.flip(0).first.T);
      assert.ok(Math.abs(flat.flip(0).first.T - flat.T) < 0.0001);
    }
    const legacy = {...taut};
    for (const key of ["depthPct","twistDeg","flipTime","linePreload","sheetPull","sheetGive","dropLimit"])
      delete legacy[key];
    for (const key of ["turnRate","shiftRate","gybeSpeed","gybeEnd","flipSpread","airShare","gybeDamping","airLaw","snapEnergy","clothDamp","gybeWindow"])
      delete legacy[key];
    assert.equal(decode(encode(legacy,3))[1].airLaw,1);
    assert.equal(decode(encode(legacy,3))[1].dropLimit,0.1);
    assert.equal(decode(encode(legacy,3))[1].flipTime,0.6);
    apply(taut);
    go(3);
    assert.match(elements.dynamicGybe.innerHTML,/Projected drag/);
    assert.match(elements.dynamicGybe.innerHTML,/2[.]28 kN/);
    assert.match(elements.dynamicGybe.innerHTML,/0[.]766 s/);
    assert.match(elements.gybeLedger.innerHTML,/Stored bending/);
    assert.match(elements.gybeLines.innerHTML,/Wind moment/);
    elements.gybeTrace.onchange({target:{value:1}});
    assert.match(elements.gybeLines.innerHTML,/3[.]32 kN/);
    assert.match(elements.gybeLines.innerHTML,/Imposed flip/);
    elements.gybeTrace.onchange({target:{value:0}});
    assert.doesNotMatch(elements.gybeLines.innerHTML,/Imposed flip/);
    elements.gybeTime.oninput({target:{value:0}});
    assert.match(elements.gybeInstant.textContent,/0[.]000 s/);
    elements.turnCases.open=true;
    elements.turnCases.ontoggle();
    assert.match(elements.turnRuns.innerHTML,/4[.]51 kN [*]/);
    assert.match(elements.turnRuns.innerHTML,/Wind shift/);
    assert.match(elements.inversion.innerHTML, /Rapid/);
    assert.match(elements.inversion.innerHTML, /Boom drop and sail inversion/);
    assert.match(elements.inversion.innerHTML, /1[.]25 kN/);
    assert.match(elements.inversion.innerHTML, /6[.]7% of broadside/);
    assert.match(elements.loadPair.innerHTML, /Rigid sail/);
    assert.match(elements.flipPeaks.innerHTML, /3[.]77 kN/);
    assert.match(elements.flipPeaks.innerHTML, /1[.]25 kN/);
    assert.ok(Math.abs(baseline.before - baseline.after) > 0.1);
    const flatRun = line({...taut, depthPct:0, twistDeg:0}).coupled(0.6);
    near(flatRun.before,flatRun.after);
    near(flatRun.after,solve(taut).M);
    near(baseline.peak.lines,baseline.peak.otherLines - baseline.peak.arm * baseline.peak.T);
    near(baseline.peak.boomMomentum + baseline.peak.sailMomentum,
      solve(taut).kinetic.I * baseline.peak.v *
      Math.cos(baseline.peak.b)**2 / (1 - (taut.tipDiff/taut.L)**2));
    assert.doesNotMatch(elements.inversion.innerHTML, /unresolved|NaN/i);
    apply({...taut, direction:0});
    go(3);
    assert.equal(elements.dynamicGybe.hidden,true);
    assert.equal(elements.inversion.hidden,true);
    assert.equal(elements.flipPeaks.innerHTML,"");
    apply(d);
    go(2);
    console.log("Taut line, inversion, flat limit and saved link checks passed.");
  }
  assert.deepEqual(Object.keys(d.onboard).slice(0,2), ["loa","beam"]);
  assert.equal(d.reefCount,3);
  assert.equal(d.sailRatio,3);
  assert.equal(sourceFor(d,"area0"),"Estimated");
  assert.equal(sourceFor(d,"reefH1"),"Estimated");
  assert.match(elements.sailEstimate.textContent,/Luff 20[.]10 m.*R1 1[.]20 m.*R2 1[.]50 m.*R3 4[.]50 m/);
  for (const [reef,area] of [67.335,59.535,57.66,40.56].entries()) {
    const input = {...d,reef};
    near(sailFor(input)["area"+reef],area);
    near(solve(input).kinetic.bundled,(67.335-area)*solve(input).kinetic.gsm/1000);
  }
  near(sailFor({...d,reef:1,reefH1:0.5,area0:70}).area1,66.75);
  near(sailFor({...d,reef:2,reefH1:0.5,area0:70}).area2,60.5);
  near(sailFor({...d,reef:1,knownAreas:1,area1:38}).area1,38);
  near(sailFor({...d,reef:3,sailRatio:2.5}).area3,33.8);
  assert.throws(()=>solve({...d,reef:2,reefH1:1.6}),/Reef rises/);
  assert.equal(decode(encode(d,2))[1].reefH1,0);
  const oldSail = {...d,area0:65,reefH1:1.4};
  delete oldSail.sailRatio;
  const restoredSail = decode(encode(oldSail,2))[1];
  near(restoredSail.area0,65);
  near(restoredSail.reefH1,1.4);
  assert.equal(restoredSail.sailRatio,3);
  assert.equal(decode(encode({...d,sailRatio:2},2))[1].sailRatio,2);
  near(d.loa, 61 * 0.3048);
  near(d.onboard.loa, d.loa);
  near(d.loa - d.stern - d.cx, 0.92964);
  near(d.stern, 10.61316);
  assert.equal(sourceFor(d, "stern"), "Estimated");
  assert.match(elements.sourceReport.textContent, /0[.]93 m aft of the bow .*5%/);
  const legacy = {...d, stern:7.5, onboard:{...d.onboard}};
  delete legacy.onboard.bowGap;
  near(decode(encode(legacy,2))[1].stern, d.stern);
  const specified = decode(encode({...legacy,stern:10},2))[1];
  near(specified.stern,10);
  near(specified.onboard.bowGap, d.loa - 10 - d.cx);
  assert.equal(sourceFor(specified,"stern"),"Calculated");
  assert.equal(sourceFor(d,"loa"), "Measured");
  assert.equal(tapeText(d.loa, "m"), "61′ 0″");
  near(d.beam, 8.7);
  const previous = {...d, loa: 15.2, onboard:{...d.onboard}};
  delete previous.onboard.loa;
  near(decode(encode(previous,2))[1].onboard.loa, 15.2);
  assert.ok(elements.form.innerHTML.indexOf('id="loa"') < elements.form.innerHTML.indexOf('id="beam"'));
  assert.ok(elements.form.innerHTML.indexOf('id="beam"') < elements.form.innerHTML.indexOf('id="attach"'));
  assert.equal(elements.panel2.hidden, true);
  assert.match(elements.shortResult.textContent, /40\.5.*2\.64 m/);
  near(g.boom(d.block)[1], 4.35);
  near(g.boom(d.attach)[2], 2.3 - 0.25);
  near(d.x1, 1.8);
  near(d.x0, 3.3);
  near(d.x0 - d.x1, 1.5);
  for (const key of ["x1","x0"]) assert.equal(sourceFor(d,key),"Measured");
  assert.ok(elements.views.innerHTML.includes("Cleat 1.80 m aft"));
  assert.ok(elements.views.innerHTML.includes("Shroud foot 3.30 m aft"));
  near(g.points[0][0], 3.3 - 0.35);
  near(g.points[0][1], 4);
  near(g.points[0][2], -0.25);
  near(g.car[1], 2.625);
  near(g.car[2], 0.25);
  near(d.y0, 4);
  assert.equal(d.point, 0);
  near(d.y1, d.beam / 2);
  const radius = g.boom(d.block, 0)[0];
  assert.equal(d.trackShape,1);
  near(Math.hypot(...g.car.slice(0,2)), radius);
  near(solve({...d,car:1}).car[0], radius);
  near(solve({...d,car:0}).car[0], g.car[0]);
  near(solve({...d,car:3, custom:1}).car[0], Math.sqrt(radius**2 - 1.625**2));
  assert.throws(() => solve({...d,block:2, onboard:undefined, car:1}), /too wide/);
  const centre = solve({...d,trackShape:2}), halfway = solve({...d,trackShape:3});
  near(centre.car[0], radius);
  near(halfway.car[0], Math.sqrt(radius**2 - (d.trackWidth/4)**2));
  near(solve({...d,trackShape:0,tx:6}).car[0],6-d.setback);
  assert.ok(g.sheet < halfway.sheet && halfway.sheet < centre.sheet);
  for (const rig of [g,centre,halfway])
    console.log("Car aft of mast and sheet span", rig.car[0]+d.setback,rig.sheet);
  assert.equal(decode(encode({...d,trackShape:3},2))[1].trackShape,3);
  const {x1,...old} = d.onboard;
  const migrated = upgrade({...d,point:3,onboard:{...old,x3:x1,blockIn:0.1,tx:9,z3:0}});
  assert.equal(migrated.point,0);
  near(migrated.tx,d.tx);
  near(migrated.x1,x1);
  assert.deepEqual([d.reefX1,d.reefX2,d.reefX3], [6.3,6.2,5.2]);
  assert.deepEqual(decode(encode(d,2))[1].onboard, d.onboard);
  assert.match(elements.views.innerHTML, /Forestay pin/);
  assert.match(elements.views.innerHTML, /Mast line/);
  assert.match(elements.views.innerHTML, /Car 6\.51 m aft/);
  assert.match(elements.shortLead.textContent, /6\.51 m aft of the mast line/);
  assert.doesNotMatch(elements.views.innerHTML, /NaN/);
  go(3);
  assert.equal(mockWindow.localStorage.getItem("nfbr.boom.v3"),saved);
  assert.ok(elements.results.innerHTML);
  console.log("Onboard readings, boom angle, block span and traveller geometry passed.");
}
