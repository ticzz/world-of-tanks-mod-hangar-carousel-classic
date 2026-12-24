const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

class Element {
  constructor(id = "") {
    this.id = id;
    this.children = [];
    this.dataset = {};
    this.className = "";
    this.attributes = {};
    this.style = {};
    this.listeners = {};
    this.classList = {
      add: (name) => { if (!this.className.split(" ").includes(name)) this.className += ` ${name}`; },
      contains: (name) => this.className.split(" ").includes(name)
    };
  }
  getAttribute(name) { return name === "data-test-id" ? this.id : this.attributes[name]; }
  setAttribute(name, value) {
    this.attributes[name] = value;
    if (name === "class") this.className = value;
  }
  removeAttribute(name) { delete this.attributes[name]; }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  dispatch(name, event = {}) {
    if (this.listeners[name]) this.listeners[name]({ preventDefault() {}, stopPropagation() {}, ...event });
  }
  getBoundingClientRect() { return { left: 10, width: 100 }; }
  querySelector() { return null; }
  appendChild(child) { child.parentElement = this; this.children.push(child); }
  remove() {
    this.parentElement.children = this.parentElement.children.filter((child) => child !== this);
  }
  set innerHTML(value) { if (value === "") this.children = []; else this.markup = value; }
  set textContent(value) { this.text = value; }
  get textContent() { return this.text || this.children.map((child) => child.textContent).join(""); }
}

const sourcePath = path.join(__dirname, "..", "res", "gui", "gameface", "mods", "hcc",
  "hangar_carousel_classic", "hangar_carousel_classic.js");
let cards = [new Element("vehicleCard-1"), new Element("vehicleCard-2")];
const head = new Element("head");
const commands = [];
const documentListeners = {};
const model = { stateJson: "", activeFiltersJson: "[]",
  onSetCardAppearance: (value) => commands.push(JSON.parse(JSON.stringify(value))) };
const context = vm.createContext({
  document: {
    head,
    addEventListener: (name, callback) => { documentListeners[name] = callback; },
    removeEventListener: (name) => { delete documentListeners[name]; },
    querySelectorAll: () => cards,
    createElement: () => new Element(),
    createElementNS: () => new Element()
  },
  window: {
    subViews: { ids: () => [1], get: () => ({ model: { hangarCarouselClassic: model } }) },
    addEventListener: () => {},
    removeEventListener: () => {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {}
  },
  engine: { whenReady: { then: () => {} } },
  requestAnimationFrame: () => {},
  console: { warn: () => {}, error: (...args) => { throw new Error(args.join(" ")); } }
});
vm.runInContext(fs.readFileSync(sourcePath, "utf8"), context);

const tooltipPath = path.join(path.dirname(sourcePath), "hangar_carousel_classic.tooltip.js");
const tooltipContext = vm.createContext({ engine: { whenReady: { then: () => {} } } });
vm.runInContext(fs.readFileSync(tooltipPath, "utf8"), tooltipContext);
for (const [value, expected] of [[1, "MB 3"], [2, "MB 2"], [3, "MB 1"], [4, "ACE"]]) {
  const card = vm.runInContext(
    `state.statsConfig = {fields: ["mastery"]}; statRows({mastery: ${value}})[0][0]`, context);
  const tooltip = vm.runInContext(
    `HCCTooltipState = {stats: {mastery: ${value}}, statsConfig: {fields: ["mastery"]}}; HCCTooltipItems()[0]`,
    tooltipContext);
  assert.equal(card.text, expected);
  assert.equal(tooltip.value, expected);
  assert.ok(card.classes.includes(`mastery-${value}`));
  assert.ok(tooltip.classes.includes(`mastery-${value}`));
}
assert.equal(vm.runInContext('masteryLabel(0)', context), "MB 0");
assert.equal(vm.runInContext(
  'HCCTooltipState = {stats: {mastery: 0}, statsConfig: {fields: ["mastery"]}}; HCCTooltipItems().length',
  tooltipContext), 0);

const stats = {
  1: { battles: 10, alphaDamage: 240 },
  2: { battles: 0, alphaDamage: 320 }
};
function publish(enabled, records = stats) {
  model.stateJson = JSON.stringify({
    version: "test", hangarActive: true, stats: records,
    statsConfig: { enabled, minimumBattles: 1, fields: ["battles", "alphaDamage"] }
  });
  vm.runInContext("syncModel(); renderCardStats();", context);
}
function overlays(card) {
  return card.children.filter((child) => child.className === "hcc-card-stats");
}

publish(true);
assert.equal(overlays(cards[0]).length, 1);
assert.match(overlays(cards[0])[0].textContent, /240/);
assert.equal(overlays(cards[1]).length, 0);
for (let i = 0; i < 3; i += 1) {
  publish(false, {});
  assert.equal(overlays(cards[0]).length, 0);
  publish(true);
  assert.equal(overlays(cards[0]).length, 1, "Off/on must recreate overlays on the same card");
}
cards = [new Element("vehicleCard-2")];
publish(true);
assert.equal(overlays(cards[0]).length, 0, "A different zero-battle card must remain hidden");
cards[0].id = "vehicleCard-1";
vm.runInContext("renderCardStats();", context);
assert.equal(overlays(cards[0]).length, 1, "A recycled eligible card must show its overlay");
const iconStats = { battles: 12, winRate: 54.2, averageDamage: 300, alphaDamage: 180,
  mastery: 3, marksOnGun: 73.1 };
model.stateJson = JSON.stringify({ version: "test", hangarActive: true, stats: { 1: iconStats },
  statsConfig: { enabled: true, minimumBattles: 1, labelMode: "icons",
    fields: ["battles", "winRate", "averageDamage", "alphaDamage", "mastery", "marksOnGun"] } });
vm.runInContext("syncModel(); renderCardStats();", context);
let cells = overlays(cards[0])[0].children.flatMap((row) => row.children);
assert.equal(cells.length, 6);
assert.ok(cells.every((cell) => cell.classList.contains("hcc-card-stat--icon")),
  "Icon cells must use the dedicated flex layout");
assert.deepEqual(cells.slice(0, 3).map((cell) => cell.children[0].attributes.src),
  ["stat_battles.png", "stat_wins.png", "stat_damage.png"].map((name) =>
    `coui://gui/gameface/mods/hcc/hangar_carousel_classic/${name}`));
assert.ok(cells.slice(3, 5).every((cell) => cell.children[0].markup));
assert.equal(cells[5].children[0].attributes.src,
  "coui://gui/gameface/mods/hcc/hangar_carousel_classic/stat_marks.png");
assert.deepEqual(cells.map((cell) => cell.children[1].textContent),
  ["12", "54.2%", "300", "180", "1", "73.10%"]);
model.stateJson = JSON.stringify({ version: "test", hangarActive: true, stats: { 1: iconStats },
  statsConfig: { enabled: true, minimumBattles: 1, labelMode: "text",
    fields: ["battles", "winRate", "averageDamage", "alphaDamage", "mastery", "marksOnGun"] } });
vm.runInContext("syncModel(); renderCardStats();", context);
cells = overlays(cards[0])[0].children.flatMap((row) => row.children);
assert.deepEqual(cells.map((cell) => cell.textContent),
  ["Batt 12", "WR 54.2%", "Avg 300", "Alpha 180", "MB 1", "MoE 73.10%"]);
assert.ok(cells.every((cell) => cell.children.length === 0), "Switching back must remove icons");
assert.ok(cells.every((cell) => !cell.classList.contains("hcc-card-stat--icon")),
  "Text cells must keep the original layout");
vm.runInContext('state = {enabled: true, selectionBorder: {enabled: true, color: "FF8C00"}}; applySelectionBorder()', context);
assert.equal(head.children.length, 1);
assert.match(head.children[0].textContent, /vehicleCard-/);
assert.match(head.children[0].textContent, /Slot_base__selected_/);
assert.match(head.children[0].textContent, /Slot_selected_/);
assert.match(head.children[0].textContent, /border-color: #FF8C00 !important/);
vm.runInContext('state.selectionBorder.color = "55CCFF"; applySelectionBorder()', context);
assert.equal(head.children.length, 1);
assert.match(head.children[0].textContent, /#55CCFF/);
vm.runInContext('state.selectionBorder.color = "bad;}"; applySelectionBorder()', context);
assert.equal(head.children.length, 0, "Invalid colors must remove the override");
vm.runInContext('state.selectionBorder.color = "FFFFFF"; applySelectionBorder(); state.enabled = false; applySelectionBorder()', context);
assert.equal(head.children.length, 0, "Disabling HCC must restore the client border");
vm.runInContext('state.enabled = true; state.selectionBorder.enabled = false; applySelectionBorder()', context);
assert.equal(head.children.length, 0, "Disabled custom borders must preserve the client appearance");

const panel = new Element();
context.panel = panel;
vm.runInContext('state = {statsConfig: {labelMode: "text"}, selectionBorder: {enabled: false, color: "FFFFFF"}}; renderCardAppearance(panel)', context);
panel.children[1].children[1].dispatch("click");
assert.deepEqual(commands.pop(), { setting: "labelMode", value: "icons" });
panel.children[3].children[0].dispatch("click");
assert.deepEqual(commands.pop(), { setting: "borderEnabled", value: "true" });
const picker = panel.children[4];
picker.children[0].children[2].dispatch("click");
assert.deepEqual(commands.pop(), { setting: "borderColor", value: "FF8C00" });
const hex = picker.children[4];
hex.value = "#aabbcc";
hex.dispatch("change");
assert.deepEqual(commands.pop(), { setting: "borderColor", value: "AABBCC" });
hex.value = "bad";
hex.dispatch("change");
assert.equal(commands.length, 0, "Invalid colors must not be sent");
const red = picker.children[1].children[1];
red.dispatch("mousedown", { button: 0, clientX: 60 });
documentListeners.mouseup({ clientX: 60 });
assert.deepEqual(commands.pop(), { setting: "borderColor", value: "80FFFF" });
assert.equal(documentListeners.mousemove, undefined, "Dragging must clean up document listeners");
panel.children[3].children[1].dispatch("click");
assert.deepEqual(commands.pop(), { setting: "borderDefault", value: "default" });

let mounted = new Element();
const nativeContent = { replaceChild: (next) => { mounted = next; mounted.parentElement = nativeContent; } };
mounted.parentElement = nativeContent;
const popover = { querySelectorAll: () => [{ parentElement: nativeContent }],
  querySelector: () => mounted };
context.document.querySelector = () => popover;
vm.runInContext('state = {enabled: true, filters: [], sorting: {}, carousel: {rows: 2}, statsConfig: {labelMode: "text"}, selectionBorder: {enabled: false, color: "FFFFFF"}}; renderNativeFilterPanel()', context);
assert.ok(mounted.children.some((element) => element.textContent === "Card statistic labels"));
assert.ok(mounted.children.some((element) => element.textContent === "Selected vehicle border"));
const previous = mounted;
vm.runInContext('state.statsConfig.labelMode = "icons"; renderNativeFilterPanel()', context);
assert.notEqual(mounted, previous, "Changing the mode must update the visible panel");
console.log("Card-stat off/on, minimum-battle exclusion, changed card set and recycled card tests passed.");
