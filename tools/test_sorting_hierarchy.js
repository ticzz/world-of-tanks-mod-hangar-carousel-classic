const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ui = fs.readFileSync(path.join(__dirname, "..", "res", "gui", "gameface", "mods",
  "hcc", "hangar_carousel_classic", "hangar_carousel_classic.js"), "utf8");
const start = ui.indexOf("const descending = Boolean(state.sorting.descending);");
const end = ui.indexOf("\n      });", start);
assert.ok(start !== -1 && end !== -1, "Sort button handler must exist");
const handler = ui.slice(start, end);
let criteria = [];
for (const mode of ["nation", "type", "level"]) {
  let command;
  const context = { state: { sorting: { descending: false } }, mode,
    active: false, activeCriteria: criteria, sortCriterionName: (value) => value.replace(/^-/, ""),
    callCommand: (_name, args) => { command = args; } };
  vm.runInNewContext(handler, context);
  criteria = JSON.parse(command.criteriaJson);
}
assert.deepEqual(criteria, ["nation", "type", "level"], "First enabled criterion must remain primary");
let command;
vm.runInNewContext(handler, {
  state: { sorting: { descending: false } }, mode: "type", active: true,
  activeCriteria: criteria, sortCriterionName: (value) => value.replace(/^-/, ""),
  callCommand: (_name, args) => { command = args; }
});
assert.deepEqual(JSON.parse(command.criteriaJson), ["nation", "level"],
  "Removing one criterion must preserve the order of the others");

const patch = fs.readFileSync(path.join(__dirname, "patch-native-carousel.ps1"), "utf8");
const pairs = [...patch.matchAll(/'([^'\r\n]+)',\s*\r?\n\s*'([^'\r\n]+)'/g)];
function replacement(prefix) {
  const matches = pairs.filter((pair) => pair[1].startsWith(prefix));
  assert.equal(matches.length, 1, `Expected one patch for ${prefix}`);
  return matches[0][2];
}
const expression = replacement("h=cs.shallow(()=>{const t=e.filters.model.computes.nationToIndex()");
const rendered = replacement("i=(n?l(n.list):p()).filter(a=>!1!==r.has(a.id)&&(!!Pr(");
const inventory = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
const payload = { filtered: false, values: { 1: [0, 1, -8], 2: [0, 0, -5],
  3: [0, 0, -10], 4: [1, 0, -10] } };
let displayed;
const context = {
  cs: { shallow: (callback) => callback },
  es: (values, compare) => [...values].sort(compare),
  e: { filters: { model: { computes: { nationToIndex: () => ({}) },
    hccSortJson: { get: () => JSON.stringify(payload) } } },
    myVehicles: { model: { getAll: () => inventory } },
    requires: { filters: { model: { hccSortJson: { get: () => JSON.stringify(payload) } } },
      statistic: { model: { get: () => ({}) } } } },
  Dr: (_nations, _types, a, b) => a.id.localeCompare(b.id), Rr: {},
  n: null, l: () => [], p: () => [...inventory].reverse(), r: new Set(inventory.map((v) => v.id)),
  Pr: () => true, Er: () => true, t: {}, s: "", H: (callback) => callback(),
  a: { set: (values) => { displayed = Array.from(values, (v) => v.id); } }
};
vm.runInNewContext(expression, context);
assert.deepEqual(Array.from(context.h(), (v) => v.id), ["3", "2", "1", "4"],
  "Native vehicle sorting must respect every criterion and descending keys");
vm.runInNewContext(`(() => { let i; ${rendered} })()`, context);
assert.deepEqual(displayed, ["3", "2", "1", "4"],
  "Rendered carousel sorting must respect every criterion");
if (process.argv[2]) {
  const bundle = fs.readFileSync(process.argv[2], "utf8");
  assert.ok(bundle.includes(expression) && bundle.includes(rendered),
    "Built 2.4.2.2 bundle must contain both tested sorting paths");
}
console.log("Sorting hierarchy and native carousel regression passed.");
