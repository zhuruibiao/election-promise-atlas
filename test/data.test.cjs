const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const data = { window: {} };
for (const file of [
  "national.js",
  "australia-regional.js",
  "australia-city-trackers.js",
  "regional.js",
]) {
  vm.runInNewContext(readFileSync(path.join(root, file), "utf8"), data);
}
const rows = Object.values(data.window).flat();
test("records are individually attributable and use supported categories", () => {
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const r of rows) {
    for (const key of [
      "id",
      "government",
      "period",
      "source",
      "kind",
      "note",
      "country",
      "jurisdiction",
    ]) {
      assert.ok(r[key]?.trim(), r.id + " missing " + key);
    }
    assert.equal(new URL(r.url).protocol, "https:");
    assert.ok(
      ["National", "State / regional", "Local"].includes(r.level),
      r.id,
    );
    assert.ok(["any", "full", "law"].includes(r.metric), r.id);
    assert.ok(
      [
        "Country comparison",
        "Election term",
        "Study sample",
        "Cross-country benchmark",
      ].includes(r.group),
      r.id,
    );
    if (r.n === null) assert.equal(r.k, null, r.id);
    else assert.ok(Number.isInteger(r.n) && r.n > 0, r.id);
    assert.ok(Number.isFinite(r.rate) && r.rate >= 0 && r.rate <= 100, r.id);
    if (r.k === null) continue;
    assert.ok(Number.isInteger(r.k) && r.k >= 0 && r.k <= r.n, r.id);
    const actual = (100 * r.k) / r.n;
    assert.ok(
      Math.abs(r.rate - actual) <= (Number.isInteger(r.rate) ? 0.5 : 0.051),
      r.id,
    );
  }
});
test("Australian subnational figures preserve unknown counts and zero verdicts", () => {
  const regional = rows.filter(
    (r) => r.country === "Australia" && r.level === "State / regional",
  );
  assert.equal(new Set(regional.map((r) => r.jurisdiction)).size, 8);
  const southAustralia = regional.find((r) => r.id === "au-sa-2022-jun-2025");
  assert.equal(southAustralia.n, null);
  assert.equal(southAustralia.estimated, true);
  const sydney = rows.find((r) => r.jurisdiction === "City of Sydney");
  assert.equal(sydney.k, 0);
  assert.equal(sydney.n, 13);
  const melbourne = rows.filter((r) => r.jurisdiction === "Melbourne");
  assert.deepEqual(
    melbourne.map((r) => [r.metric, r.k, r.n]),
    [
      ["full", 2, 24],
      ["any", 10, 24],
    ],
  );
});
test("the country samples reconcile with both benchmarks", () => {
  const countries = rows.filter((r) => r.group === "Country comparison");
  const australian = rows.find((r) => r.id === "cpp-au");
  const others = rows.find((r) => r.id === "cpp-12");
  assert.equal(countries.length, 13);
  assert.equal(
    countries.reduce((total, r) => total + r.n, 0),
    9838,
  );
  assert.equal(others.n + australian.n, 9838);
  assert.equal(others.rate, 60);
  assert.equal(australian.rate, 79);
  const terms = rows.filter((r) => /^au-20\d\d$/.test(r.id));
  assert.equal(
    terms.reduce((total, r) => total + r.n, 0),
    australian.n,
  );
});
