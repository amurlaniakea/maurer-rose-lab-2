// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const htmlPath = path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");

function loadMathApi() {
  const startMarker = "/* BEGIN_TESTABLE_MATH */";
  const endMarker = "/* END_TESTABLE_MATH */";
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker);
  assert.notEqual(start, -1, "The testable math block must exist");
  assert.notEqual(end, -1, "The testable math block must have an end marker");
  assert.ok(end > start, "The math block markers must be ordered");

  const source = html.slice(start + startMarker.length, end);
  const sandbox = {};
  vm.runInNewContext(
    `${source}\nthis.mathApi = { petalCount, polarPoint, generateMaurerPoints, generateRosePoints };`,
    sandbox,
    { timeout: 1000 }
  );
  return sandbox.mathApi;
}

const math = loadMathApi();
const near = (actual, expected, tolerance = 1e-10) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} should be near ${expected}`);
};

test("petal count follows parity: odd n and even 2n", () => {
  assert.equal(math.petalCount(1), 1);
  assert.equal(math.petalCount(5), 5);
  assert.equal(math.petalCount(2), 4);
  assert.equal(math.petalCount(6), 12);
  assert.equal(math.petalCount(20), 40);
});

test("Maurer sampling creates exactly 361 ordered points", () => {
  const points = math.generateMaurerPoints(6, 71);
  assert.equal(points.length, 361);
  assert.equal(points[0].k, 0);
  assert.equal(points[360].k, 360);
  assert.equal(points[0].x, 0);
  assert.equal(points[0].y, 0);
});

test("Maurer sample uses theta = k * d * PI / 180", () => {
  const [origin, second] = math.generateMaurerPoints(6, 71);
  const theta = 71 * Math.PI / 180;
  const radius = Math.sin(6 * theta);
  near(second.theta, theta);
  near(second.r, radius);
  near(second.x, radius * Math.cos(theta));
  near(second.y, radius * Math.sin(theta));
  assert.equal(origin.k, 0);
});

test("integer angular step closes the 361-point route", () => {
  const points = math.generateMaurerPoints(7, 19);
  near(points[360].x, points[0].x, 1e-9);
  near(points[360].y, points[0].y, 1e-9);
});

test("decimal angular steps are retained without rounding in the math core", () => {
  const points = math.generateMaurerPoints(12, 137.3);
  near(points[1].theta, 137.3 * Math.PI / 180);
  assert.ok(Math.hypot(points[360].x - points[0].x, points[360].y - points[0].y) > 1e-6);
});

test("base rose sampling includes both ends of a full turn", () => {
  const points = math.generateRosePoints(5, 720);
  assert.equal(points.length, 721);
  near(points[0].x, points[720].x, 1e-9);
  near(points[0].y, points[720].y, 1e-9);
});

test("HTML includes three language dictionaries and paired number/range controls", () => {
  for (const language of ["es:", "en:", "fr:"]) {
    assert.ok(html.includes(language), `Missing translation dictionary ${language}`);
  }
  assert.match(html, /id="nRange"[^>]*type="range"/);
  assert.match(html, /id="nNumber"[^>]*type="number"/);
  assert.match(html, /id="dRange"[^>]*type="range"/);
  assert.match(html, /id="dNumber"[^>]*type="number"/);
  assert.match(html, /id="languageSelect"/);
});

test("standalone application has license and author notices with no external runtime dependencies", () => {
  assert.match(html, /SPDX-License-Identifier: AGPL-3\.0-or-later/);
  assert.match(html, /Pedro Sordo Martínez/);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  assert.doesNotMatch(html, /<link[^>]+rel=["']stylesheet["'][^>]*href=/i);
  assert.match(html, /https:\/\/github\.com\/amurlaniakea\/maurer-rose-lab-2/);
  assert.match(html, /https:\/\/dev\.to\/magopredator/);
});
