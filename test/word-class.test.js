/**
 * Common-word + plural classification tests (shipped filter.js + common-words.js).
 * Run: node test/word-class.test.js
 */
"use strict";

var path = require("path");
var assert = require("assert");

var root = path.join(__dirname, "..");
var WORDS = require(path.join(root, "words.js"));
var common = require(path.join(root, "common-words.js"));
var filter = require(path.join(root, "filter.js"));

var COMMON_SET = common.COMMON_SET;
var passed = 0;
var failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("PASS  " + name);
  } catch (e) {
    failed++;
    console.error("FAIL  " + name);
    console.error("      " + (e && e.stack ? e.stack : e));
  }
}

test("common set is official NYT answer list", function () {
  assert.strictEqual(common.COMMON_WORDS.length, 2473);
  assert.ok(COMMON_SET.DEATH);
  assert.ok(COMMON_SET.ABOUT);
  assert.ok(COMMON_SET.ABACK);
  assert.ok(COMMON_SET.GEODE); // NYT #1882, 2026-08-14
  assert.ok(COMMON_SET.ASPIC); // NYT #1884, 2026-08-16
  assert.ok(COMMON_SET.RUNNY); // NYT #1892, 2026-08-24
  assert.ok(COMMON_SET.CAPON); // NYT #1894, 2026-08-26
  assert.ok(COMMON_SET.TWEEN); // NYT #1896, 2026-08-28
  assert.ok(COMMON_SET.INTEL); // NYT #1898, 2026-08-30
  assert.ok(COMMON_SET.SOUPY); // NYT #1904, 2026-09-05
  assert.ok(COMMON_SET.BEIGE); // NYT #1905, 2026-09-06
  assert.ok(COMMON_SET.LIVEN); // NYT #1907, 2026-09-08
  assert.ok(COMMON_SET.NIFTY); // NYT #1911, 2026-09-12
  assert.ok(COMMON_SET.WAKEN); // NYT #1918, 2026-09-19
  assert.ok(COMMON_SET.PAGER); // NYT #1920, 2026-09-21
  assert.ok(COMMON_SET.MESSY); // NYT #1923, 2026-09-24
  assert.ok(COMMON_SET.RITZY); // NYT #1930, 2026-10-01
  assert.ok(COMMON_SET.USURY); // NYT #1931, 2026-10-02
  assert.ok(COMMON_SET.PEEVE); // NYT #1932, 2026-10-03
  assert.ok(COMMON_SET.STREW); // NYT #1937, 2026-10-08
  assert.ok(COMMON_SET.BUMPY); // NYT #1939, 2026-10-10
  assert.ok(COMMON_SET.UNCAP); // NYT #1940, 2026-10-11
  assert.ok(COMMON_SET.YODEL); // NYT #1941, 2026-10-12
  assert.ok(COMMON_SET.PSYCH); // NYT #1943, 2026-10-14
  assert.ok(COMMON_SET.TRILL); // NYT #1952, 2026-10-23
  assert.ok(COMMON_SET.HOLEY); // NYT #1953, 2026-10-24
  assert.ok(COMMON_SET.DRECK); // NYT #1954, 2026-10-25
  assert.ok(COMMON_SET.GRIST); // NYT #1957, 2026-10-28
  assert.ok(COMMON_SET.SCOOT); // NYT #1962, 2026-11-02
  assert.ok(COMMON_SET.PARCH); // NYT #1965, 2026-11-05
  assert.ok(COMMON_SET.PRATE); // NYT #1967, 2026-11-07
  assert.ok(COMMON_SET.MOXIE); // NYT #1973, 2026-11-13
  assert.ok(COMMON_SET.SNARK); // NYT #1975, 2026-11-15
  assert.ok(COMMON_SET.STENT); // NYT #1981, 2026-11-21
  assert.ok(COMMON_SET.UPEND); // NYT #1982, 2026-11-22
  assert.ok(COMMON_SET.SHEAF); // NYT #1987, 2026-11-27
  assert.ok(COMMON_SET.PEONY); // NYT #1989, 2026-11-29
  assert.ok(COMMON_SET.DORKY); // NYT #1992, 2026-12-02
  assert.ok(COMMON_SET.AGAVE); // NYT #2002, 2026-12-12
  assert.ok(COMMON_SET.REMAP); // NYT #2003, 2026-12-13
  assert.ok(COMMON_SET.LAYUP); // NYT #2006, 2026-12-16
  assert.ok(COMMON_SET.VROOM); // NYT #2007, 2026-12-17
  assert.ok(COMMON_SET.BLING);
  assert.ok(COMMON_SET.LATKE);
  assert.ok(!COMMON_SET.NIKAU); // NYT allowed guess, not an answer
  assert.ok(!COMMON_SET.AAPAS); // NYT allowed guess, not an answer
  assert.ok(!COMMON_SET.SMURF); // local-only dict word, not NYT
});

test("NYT-added answers that were only on the allowed-guess list are categorized as answers", function () {
  var added = [
    "ALOHA", "ASPIC", "ATLAS", "ATRIA", "BALSA", "BEAUT", "CAROM", "CLUNK", "COLIC",
    "CUBIT", "DIVOT", "EMOJI", "GEODE", "GIZMO", "GOFER", "GRIFT", "GUANO",
    "GUNKY", "HYDRA", "INDIE", "KAZOO", "KEFIR", "KNELL", "LASER", "LORIS",
    "MATTE", "MAVEN", "MOMMY", "MOOCH", "MUGGY", "NERVY", "OASIS", "OOMPH",
    "PIOUS", "PRIMP", "PSHAW", "SHILL", "SHRED", "SITAR", "SNAFU", "SPATE",
    "SQUID", "SUEDE", "TAUPE", "TINGE", "TIZZY", "TOADY", "UVULA",
    "BLING", "LATKE", "ADIEU", "UMAMI", "MOCHI", "HAIKU", "OKAPI", "RUNNY", "CAPON", "TWEEN", "INTEL", "SOUPY", "BEIGE", "LIVEN", "NIFTY", "WAKEN", "PAGER", "MESSY", "RITZY", "USURY", "PEEVE", "STREW", "BUMPY", "UNCAP", "YODEL", "PSYCH", "TRILL", "HOLEY", "DRECK", "GRIST", "SCOOT", "PARCH", "PRATE", "MOXIE", "SNARK", "STENT", "UPEND", "SHEAF", "PEONY", "DORKY", "AGAVE", "REMAP", "LAYUP", "VROOM"
  ];
  added.forEach(function (w) {
    assert.ok(COMMON_SET[w], w + " has been an official NYT answer");
  });
});

test("NYT-retired original answers are not in the answer set", function () {
  ["AGORA", "FIBRE", "LYNCH", "PUPAL", "SLAVE", "WENCH"].forEach(function (w) {
    assert.ok(!COMMON_SET[w], w + " was removed from the NYT answer list");
    assert.ok(WORDS.indexOf(w) >= 0, w + " remains an allowed guess");
  });
});

test("isLikelyPlural: TOOLS yes, GLASS no, FOCUS no, DEATH no", function () {
  assert.strictEqual(filter.isLikelyPlural("TOOLS"), true);
  assert.strictEqual(filter.isLikelyPlural("BEARS"), true);
  assert.strictEqual(filter.isLikelyPlural("GLASS"), false);
  assert.strictEqual(filter.isLikelyPlural("FOCUS"), false);
  assert.strictEqual(filter.isLikelyPlural("BASIS"), false);
  assert.strictEqual(filter.isLikelyPlural("DEATH"), false);
});

test("commonOnly filters to common set", function () {
  var c = filter.defaultConstraints();
  c.commonOnly = true;
  var rows = filter.filterWords(WORDS, c, COMMON_SET);
  assert.ok(rows.length > 0);
  assert.ok(rows.length < WORDS.length);
  rows.forEach(function (r) {
    assert.ok(COMMON_SET[r.word], r.word);
  });
  assert.ok(rows.some(function (r) {
    return r.word === "DEATH";
  }));
  assert.ok(
    !rows.some(function (r) {
      return r.word === "NIKAU"; // allowed guess only
    })
  );
  assert.ok(
    !rows.some(function (r) {
      return r.word === "SMURF";
    })
  );
});

test("excludePlurals removes -s forms from main", function () {
  var c = filter.defaultConstraints();
  c.excludePlurals = true;
  var rows = filter.filterWords(WORDS, c, COMMON_SET);
  rows.forEach(function (r) {
    assert.ok(!filter.isLikelyPlural(r.word), r.word);
  });
});

test("requirePlural keeps only plurals", function () {
  var c = filter.defaultConstraints();
  c.requirePlural = true;
  c.commonOnly = true;
  var rows = filter.filterWords(WORDS, c, COMMON_SET);
  assert.ok(rows.length > 0);
  rows.forEach(function (r) {
    assert.ok(filter.isLikelyPlural(r.word), r.word);
    assert.ok(COMMON_SET[r.word], r.word);
  });
});

test("common + exclude plurals default UI combo", function () {
  var c = filter.defaultConstraints();
  c.commonOnly = true;
  c.excludePlurals = true;
  var rows = filter.filterWords(WORDS, c, COMMON_SET);
  assert.ok(rows.length > 2000);
  assert.ok(rows.length <= 2473);
  assert.ok(rows.length < WORDS.length);
  rows.forEach(function (r) {
    assert.ok(COMMON_SET[r.word]);
    assert.ok(!filter.isLikelyPlural(r.word));
  });
});

console.log("");
console.log(passed + " passed, " + failed + " failed");
if (failed > 0) process.exit(1);
