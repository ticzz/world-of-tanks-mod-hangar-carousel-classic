const MODEL_NAME = "hangarCarouselClassic";
const CARD_PREFIX = "vehicleCard-";

const LABELS = {
  en: {
    filters: "HCC filters",
    filter_count_description: "ALL shows the vehicles matching every active filter; each filter count shows the matching vehicles within that current selection.",
    filter_all: "All vehicles",
    filter_more_credits: "More credits",
    filter_postprogression_not_full: "Field modifications incomplete",
    filter_non_elite: "Non-elite tanks",
    filter_not_ready: "Broken / crew incomplete",
    filter_marks_incomplete: "Marks incomplete (Tier V+)",
    filter_crew_not_maxed: "Crew not fully trained",
    sort_default: "Default order",
    sort_nation: "Nation",
    sort_type: "Vehicle type",
    sort_level: "Tier",
    sort_maxBattleTier: "Max battle tier",
    sort_premium: "Premium vehicles",
    sort_markOfMastery: "Mastery Badge",
    sort_battlePassPoints: "Battle Pass points",
    sort_battles: "Battles",
    sort_winRate: "Win rate",
    sort_averageDamage: "Average damage",
    sort_alphaDamage: "Alpha damage",
    sort_marksOnGun: "Marks of Excellence",
    sort_lastPlayed: "Last played (HCC)",
    sorting: "HCC sorting",
    stat_battles: "Batt",
    stat_win_rate: "WR",
    stat_damage: "Avg",
    stat_alpha_damage: "Alpha",
    stat_mastery: "MB",
    stat_marks: "MoE",
    carousel_rows: "Carousel rows",
    carousel_rows_description: "Number of vehicle rows displayed in the hangar carousel.",
    carousel_auto: "Automatic rows",
    carousel_auto_description: "Uses native WoT rows for up to 16 matching vehicles, 3 rows for up to 24, and 4 above 24.",
    card_labels: "Card statistic labels",
    card_labels_text: "Text",
    card_labels_icons: "Icons",
    selection_border: "Selected vehicle border",
    selection_border_custom: "Custom color",
    selection_border_default: "Default",
    selection_border_hex: "Hex color",
    ascending: "Ascending",
    descending: "Descending",
    refresh: "Refresh HCC data",
    unavailable: "Vehicle playlists are unavailable in this client mode"
  }
};

const SORT_ICONS = {
  default: "<>",
  battles: "##",
  winRate: "WR",
  averageDamage: "DMG",
  alphaDamage: "ALPHA",
  marksOnGun: "MOE",
  lastPlayed: "LP"
};

// Sort criteria without a short text label get a stroke icon in the style of FILTER_ICONS
const SORT_SVG_ICONS = {
  nation: '<path d="M6 21V4"/><path d="M6 4h12l-3 4.5 3 4.5H6"/>',
  type: '<rect x="2.5" y="13" width="17" height="6" rx="3"/><circle cx="6.5" cy="16" r="1"/><circle cx="11" cy="16" r="1"/><circle cx="15.5" cy="16" r="1"/><path d="M4.5 13l2-3.5h10l2 3.5"/><path d="M8 9.5V6h6.5v3.5"/><path d="M14.5 7.5h8"/>',
  level: '<path d="M6 19l6-4 6 4"/><path d="M6 13.5l6-4 6 4"/><path d="M6 8l6-4 6 4"/>',
  maxBattleTier: '<path d="M5 4h14"/><path d="M12 20V9"/><path d="M7.5 13.5L12 9l4.5 4.5"/>',
  premium: '<path d="M4 19h16"/><path d="M4.5 16L3 7l5 3.5L12 4l4 6.5L21 7l-1.5 9z"/>',
  markOfMastery: '<path d="M12 3l7 2.8v5.4c0 4.4-2.9 7.9-7 9.8-4.1-1.9-7-5.4-7-9.8V5.8z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
  battlePassPoints: '<path d="M6 3h12v18l-6-4.2L6 21z"/><path d="M9 9.5l3 2.5 3-2.5"/>'
};

// The game font has no circular arrow glyph, so the refresh button is drawn as an icon too
const REFRESH_ICON = '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.5H15"/>';

const SORT_DIRECTION_ICONS = {
  descending: "v",
  ascending: "^"
};

const FILTER_SVG_NS = "http://www.w3.org/2000/svg";

const CARD_STAT_ICONS = {
  battles: "stat_battles.png",
  winRate: "stat_wins.png",
  averageDamage: "stat_damage.png",
  alphaDamage: '<circle cx="12" cy="12" r="6"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  mastery: '<path d="M12 3l7 3v5c0 4-3 8-7 10-4-2-7-6-7-10V6z"/><path d="M8.5 13l2.2 2.2 4.8-5"/>',
  marksOnGun: "stat_marks.png"
};
const CARD_STAT_ICON_ROOT = "coui://gui/gameface/mods/hcc/hangar_carousel_classic/";

const FILTER_ICONS = {
  all: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  more_credits: '<path d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 1.7 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3"/>',
  postprogression_not_full: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
  non_elite: '<rect x="12" y="4.2" width="11" height="11" rx="1.5" transform="rotate(45 12 12)"/>',
  not_ready: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  marks_incomplete: '<circle cx="12" cy="8" r="5.2"/><path d="M8.4 12.9L7 21l5-2.8L17 21l-1.4-8.1"/>',
  crew_not_maxed: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c0-3.6 2.9-6.2 6.5-6.2s6.5 2.6 6.5 6.2"/>'
};

function setButtonIcon(button, filterId) {
  while (button.firstChild) {
    button.removeChild(button.firstChild);
  }
  const svg = document.createElementNS(FILTER_SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = FILTER_ICONS[filterId] || FILTER_ICONS.all;
  button.appendChild(svg);
}

function setButtonSvg(element, markup, className) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
  const svg = document.createElementNS(FILTER_SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", className);
  svg.innerHTML = markup;
  element.appendChild(svg);
}

let state = { stats: {}, statsConfig: {}, filtering: {}, sorting: {}, actionCards: {}, carousel: { rows: 2 }, filters: [], activeFilters: [], enabled: false, hangarActive: false };
let lastStateJson = "";
let lastActiveFiltersJson = "";
let lastStatsDiagnostic = "";
let renderFrameId = null;
let tooltipElement = null;
let observer = null;
let syncIntervalId = null;
let renderIntervalId = null;
let engineApi = null;
let engineListenerBound = false;
let started = false;
let ready = false;
let disposed = false;
let selectionBorderStyle = null;
let colorDragCleanup = null;

function setButtonGlyph(element, glyph, className) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
  const span = document.createElement("span");
  span.className = className;
  span.textContent = String(glyph || "");
  element.appendChild(span);
}

function unwrap(value) {
  if (value && typeof value === "object" && Object.prototype.hasOwnProperty.call(value, "value")) {
    return value.value;
  }
  return value;
}

function labels() {
  return LABELS.en;
}

function sortCriterionName(criterion) {
  return String(criterion || "").replace(/^-/, "");
}

function currentSortCriteria() {
  if (Array.isArray(state.sorting?.signedCriteria)) {
    return state.sorting.signedCriteria.map((criterion) => String(criterion || "")).filter(Boolean);
  }
  if (Array.isArray(state.sorting?.criteria)) {
    return state.sorting.criteria.map((criterion) => String(criterion || "")).filter(Boolean);
  }
  return state.sorting?.mode && state.sorting.mode !== "default" ? [state.sorting.mode] : [];
}

function findModel() {
  if (!window.subViews) return null;
  for (const id of window.subViews.ids()) {
    const candidate = window.subViews.get(id)?.model?.[MODEL_NAME];
    if (candidate) return candidate;
  }
  return null;
}

function callCommand(commandName, payload) {
  const model = findModel();
  if (!model || typeof model[commandName] !== "function") return false;
  try {
    if (payload === undefined) model[commandName]();
    else model[commandName](payload);
    return true;
  } catch (error) {
    console.error(`[mod_hangar_carousel_classic] ${commandName} failed`, error);
    return false;
  }
}

function scheduleRender() {
  if (!started || renderFrameId !== null) return;
  renderFrameId = window.requestAnimationFrame(() => {
    renderFrameId = null;
    if (!started) return;
    if (state.hangarActive === false) {
      clearGlobalDecorations();
      return;
    }
    for (const root of [document.documentElement, document.body]) {
      if (root) root.classList.add("hcc-carousel-ready");
    }
    applyActionCardsVisibility();
    applySelectionBorder();
    renderNativeFilterPanel();
    renderCardStats();
  });
}

function clearGlobalDecorations() {
  if (colorDragCleanup) colorDragCleanup();
  if (selectionBorderStyle) {
    selectionBorderStyle.remove();
    selectionBorderStyle = null;
  }
  for (const root of [document.documentElement, document.body]) {
    if (!root) continue;
    root.classList.remove("hcc-carousel-ready");
    root.classList.remove("hcc-hide-buy-tank", "hcc-hide-buy-slot", "hcc-hide-restore-tank");
  }
  hideTooltip();
  document.querySelectorAll(".hcc-native-section").forEach((node) => node.remove());
  document.querySelectorAll(".hcc-card-stats").forEach((node) => node.remove());
  document.querySelectorAll(".hcc-card-stats-host").forEach((node) => {
    node.classList.remove("hcc-card-stats-host");
  });
}

function applySelectionBorder() {
  const color = state.selectionBorder?.color;
  if (!state.enabled || !state.selectionBorder?.enabled || !/^[0-9a-fA-F]{6}$/.test(color || "")) {
    if (selectionBorderStyle) {
      selectionBorderStyle.remove();
      selectionBorderStyle = null;
    }
    return;
  }
  if (!selectionBorderStyle) {
    if (!document.head) {
      console.error("[mod_hangar_carousel_classic] Cannot apply selected vehicle border: document head is missing");
      return;
    }
    selectionBorderStyle = document.createElement("style");
    document.head.appendChild(selectionBorderStyle);
  }
  const card = '.hcc-carousel-ready [data-test-id^="vehicleCard-"][class*="Slot_base__selected_"]';
  const border = '[class*="Slot_selected_"]';
  const css = `${card} ${border} { border-color: #${color} !important; }`;
  if (selectionBorderStyle.textContent !== css) selectionBorderStyle.textContent = css;
}

function applyActionCardsVisibility() {
  const classes = {
    hideBuyTank: "hcc-hide-buy-tank",
    hideBuySlot: "hcc-hide-buy-slot",
    hideRestoreTank: "hcc-hide-restore-tank"
  };
  for (const root of [document.documentElement, document.body]) {
    if (!root) continue;
    for (const [key, className] of Object.entries(classes)) {
      root.classList.toggle(className, Boolean(state.actionCards?.[key]));
    }
  }
}

function formatCompact(value) {
  const number = Number(value || 0);
  if (number >= 10000) return `${(number / 1000).toFixed(number >= 100000 ? 0 : 1)}k`;
  return number.toLocaleString();
}

function masteryLabel(value) {
  const mastery = Number(value || 0);
  if (mastery >= 4) return "ACE";
  const badgeClass = mastery === 1 ? 3 : mastery === 3 ? 1 : mastery;
  return `${labels().stat_mastery} ${badgeClass}`;
}

function marksLevel(stats) {
  const explicitLevel = Number(stats.marksOnGunLevel || 0);
  if (explicitLevel > 0) return explicitLevel;
  const rating = Number(stats.marksOnGun || 0);
  if (rating >= 95) return 3;
  if (rating >= 85) return 2;
  if (rating >= 65) return 1;
  return 0;
}

function winRateBand(value) {
  const winRate = Number(value || 0);
  if (winRate < 47) return "bad";
  if (winRate < 50) return "below-average";
  if (winRate < 52) return "average";
  if (winRate < 55) return "good";
  if (winRate < 60) return "great";
  return "exceptional";
}

function statRows(stats) {
  const fields = state.statsConfig?.fields || [];
  const items = [];
  if (fields.includes("battles")) {
    items.push({ key: "battles", classes: ["battles"], text: `${labels().stat_battles} ${formatCompact(stats.battles)}`, value: formatCompact(stats.battles) });
  }
  if (fields.includes("winRate")) {
    const winRate = Number(stats.winRate || 0);
    items.push({
      classes: ["win-rate"],
      key: "winRate", text: `${labels().stat_win_rate} ${winRate.toFixed(1)}%`, value: `${winRate.toFixed(1)}%`
    });
  }
  if (fields.includes("averageDamage")) {
    items.push({ key: "averageDamage", classes: ["damage"], text: `${labels().stat_damage} ${formatCompact(stats.averageDamage)}`, value: formatCompact(stats.averageDamage) });
  }
  if (fields.includes("alphaDamage")) {
    items.push({ key: "alphaDamage", classes: ["alpha-damage"], text: `${labels().stat_alpha_damage} ${formatCompact(stats.alphaDamage)}`, value: formatCompact(stats.alphaDamage) });
  }
  if (fields.includes("mastery")) {
    const mastery = Number(stats.mastery || 0);
    items.push({ key: "mastery", classes: ["mastery", `mastery-${mastery}`], text: masteryLabel(mastery),
      value: mastery >= 4 ? "ACE" : String(mastery === 1 ? 3 : mastery === 3 ? 1 : mastery) });
  }
  if (fields.includes("marksOnGun")) {
    const marks = Number(stats.marksOnGun || 0);
    const level = marksLevel(stats);
    const classes = ["marks"];
    if (level > 0) classes.push(`marks-${level}`);
    items.push({ key: "marksOnGun", classes, text: `${labels().stat_marks} ${marks.toFixed(2)}%`, value: `${marks.toFixed(2)}%` });
  }

  const rows = [];
  for (let index = 0; index < items.length; index += 2) {
    rows.push(items.slice(index, index + 2));
  }
  return rows;
}

function directChildByClass(parent, className) {
  for (const child of parent.children) {
    if (child.classList.contains(className)) return child;
  }
  return null;
}

function renderCardStats() {
  const minimumBattles = Number(state.statsConfig?.minimumBattles ?? 1);
  const cards = Array.from(document.querySelectorAll(`[data-test-id^="${CARD_PREFIX}"]`));
  let matched = 0;
  let visible = 0;
  let belowMinimum = 0;
  const overlayIds = [];
  let sampleText = "";
  cards.forEach((card) => {
    const id = card.getAttribute("data-test-id").slice(CARD_PREFIX.length);
    const stats = state.stats?.[id];
    const nativeContent = card.querySelector('[class*="Card_content_"]');
    const staleOverlay = nativeContent ? directChildByClass(nativeContent, "hcc-card-stats") : null;
    if (staleOverlay) staleOverlay.remove();
    const host = card;
    host.classList.add("hcc-card-stats-host");
    let overlay = directChildByClass(host, "hcc-card-stats");
    if (stats) matched += 1;
    if (stats && Number(stats.battles) < minimumBattles) belowMinimum += 1;
    card.removeAttribute("data-hcc-stats");
    if (!stats || Number(stats.battles) < minimumBattles || state.statsConfig?.enabled === false) {
      if (overlay) overlay.remove();
      return;
    }

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "hcc-card-stats";
      overlay.dataset.vehicleId = id;
      host.appendChild(overlay);
    }

    const rows = statRows(stats);
    const iconMode = state.statsConfig?.labelMode === "icons";
    const signature = JSON.stringify([iconMode, rows]);
    if (overlay.dataset.signature !== signature) {
      overlay.dataset.signature = signature;
      overlay.innerHTML = "";
      rows.forEach((items) => {
        const line = document.createElement("div");
        line.className = "hcc-card-stats-line";
        items.forEach((item) => {
          const value = document.createElement("span");
          value.className = `hcc-card-stat ${item.classes.map((name) => `hcc-card-stat--${name}`).join(" ")}`;
          if (iconMode) {
            value.classList.add("hcc-card-stat--icon");
            const iconSource = CARD_STAT_ICONS[item.key];
            const icon = iconSource.endsWith(".png")
              ? document.createElement("img") : document.createElementNS(FILTER_SVG_NS, "svg");
            icon.setAttribute("class", "hcc-card-stat-icon");
            icon.setAttribute("aria-hidden", "true");
            if (iconSource.endsWith(".png")) {
              icon.setAttribute("src", CARD_STAT_ICON_ROOT + iconSource);
              icon.onerror = () => console.error(`[mod_hangar_carousel_classic] Missing card statistic icon: ${iconSource}`);
            } else {
              icon.setAttribute("viewBox", "0 0 24 24");
              icon.innerHTML = iconSource;
            }
            value.setAttribute("aria-label", item.text);
            value.appendChild(icon);
            const statValue = document.createElement("span");
            statValue.textContent = item.value;
            value.appendChild(statValue);
          } else {
            value.textContent = item.text;
          }
          line.appendChild(value);
        });
        overlay.appendChild(line);
      });
    }
    if (!sampleText) sampleText = `${id}=${overlay.textContent}`;
    visible += 1;
    overlayIds.push(id);
  });

  const diagnostic = `${cards.length}/${matched}/${visible}/${Object.keys(state.stats || {}).length}`;
  const details = `enabled=${state.statsConfig?.enabled !== false} minimumBattles=${minimumBattles} ` +
    `belowMinimum=${belowMinimum} overlay_ids=${overlayIds.join(",")}`;
  const diagnosticSignature = `${diagnostic}; ${details}`;
  if (diagnosticSignature !== lastStatsDiagnostic) {
    lastStatsDiagnostic = diagnosticSignature;
    console.warn(`[mod_hangar_carousel_classic] cards/matched/visible/stats: ${diagnostic}; ${details}; sample: ${sampleText}`);
  }
}

function hideTooltip() {
  if (!tooltipElement) return;
  tooltipElement.remove();
  tooltipElement = null;
}

function showTooltip(anchor, title, description) {
  hideTooltip();
  const rect = anchor.getBoundingClientRect();
  const tooltip = document.createElement("div");
  tooltip.className = "hcc-hover-tooltip";
  const titleElement = document.createElement("div");
  titleElement.className = "hcc-hover-tooltip-title";
  titleElement.textContent = title;
  tooltip.appendChild(titleElement);
  if (description) {
    const descriptionElement = document.createElement("div");
    descriptionElement.className = "hcc-hover-tooltip-description";
    descriptionElement.textContent = description;
    tooltip.appendChild(descriptionElement);
  }
  tooltip.style.left = `${Math.round(rect.right + 8)}px`;
  tooltip.style.top = `${Math.round(rect.top + rect.height / 2)}px`;
  document.body.appendChild(tooltip);
  tooltipElement = tooltip;
}

function bindTooltip(button, title, description) {
  button.addEventListener("mouseenter", () => showTooltip(button, title, description));
  button.addEventListener("mouseleave", hideTooltip);
  button.addEventListener("click", hideTooltip);
}

function addHeading(parent, text, description = "") {
  const heading = document.createElement("div");
  heading.className = "hcc-native-heading";
  heading.textContent = text;
  if (description) {
    heading.title = description;
    bindTooltip(heading, text, description);
  }
  parent.appendChild(heading);
}

function carouselRowButtonContent(rows) {
  const automatic = Number(rows) === 0;
  const visibleRows = automatic ? 4 : Number(rows);
  const bars = [];
  for (let index = 0; index < visibleRows; index += 1) {
    bars.push('<span class="hcc-native-row-bar"></span>');
  }
  return `<span class="hcc-native-row-bars" aria-hidden="true">${bars.join("")}</span>` +
    `<span class="hcc-native-row-button-label" style="color:#fff!important">${automatic ? "A" : rows}</span>`;
}

function renderCardAppearance(parent) {
  const command = (setting, value) => callCommand("onSetCardAppearance", { setting, value });
  const button = (container, text, active, onClick) => {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "hcc-native-appearance-button";
    if (active) element.classList.add("hcc-native-appearance-button--active");
    element.textContent = text;
    element.setAttribute("aria-pressed", String(active));
    element.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      onClick();
    });
    container.appendChild(element);
    return element;
  };

  addHeading(parent, labels().card_labels);
  const modes = document.createElement("div");
  modes.className = "hcc-native-appearance-row";
  parent.appendChild(modes);
  for (const mode of ["text", "icons"]) {
    button(modes, labels()[`card_labels_${mode}`], (state.statsConfig?.labelMode || "text") === mode,
      () => command("labelMode", mode));
  }

  addHeading(parent, labels().selection_border);
  const border = state.selectionBorder || {};
  const controls = document.createElement("div");
  controls.className = "hcc-native-appearance-row";
  parent.appendChild(controls);
  button(controls, labels().selection_border_custom, Boolean(border.enabled),
    () => command("borderEnabled", String(!border.enabled)));
  button(controls, labels().selection_border_default, false, () => command("borderDefault", "default"));

  let color = /^[0-9a-fA-F]{6}$/.test(border.color || "") ? border.color.toUpperCase() : "FFFFFF";
  const picker = document.createElement("div");
  picker.className = "hcc-native-color-picker";
  parent.appendChild(picker);
  const presets = document.createElement("div");
  presets.className = "hcc-native-color-presets";
  picker.appendChild(presets);
  for (const preset of ["FFFFFF", "FFCC66", "FF8C00", "FF3333", "66DD66", "55CCFF", "5577FF", "CC66FF"]) {
    const swatch = button(presets, "", color === preset, () => command("borderColor", preset));
    swatch.classList.add("hcc-native-color-swatch");
    swatch.style.backgroundColor = `#${preset}`;
    swatch.setAttribute("aria-label", `#${preset}`);
    swatch.title = `#${preset}`;
  }

  const hex = document.createElement("input");
  hex.type = "text";
  hex.className = "hcc-native-color-hex";
  hex.maxLength = 7;
  hex.setAttribute("aria-label", labels().selection_border_hex);
  const channels = [];
  const updatePicker = () => {
    hex.value = `#${color}`;
    const rgb = [0, 2, 4].map((offset) => parseInt(color.slice(offset, offset + 2), 16));
    channels.forEach(({ bar, marker }, index) => {
      const low = rgb.slice();
      const high = rgb.slice();
      low[index] = 0;
      high[index] = 255;
      bar.style.background = `linear-gradient(to right, rgb(${low.join(",")}), rgb(${high.join(",")}))`;
      marker.style.left = `${rgb[index] / 255 * 100}%`;
      bar.setAttribute("aria-valuenow", String(rgb[index]));
    });
  };
  for (const [index, label] of ["R", "G", "B"].entries()) {
    const row = document.createElement("div");
    row.className = "hcc-native-color-channel";
    const name = document.createElement("span");
    name.textContent = label;
    row.appendChild(name);
    const bar = document.createElement("div");
    bar.className = "hcc-native-color-bar";
    bar.setAttribute("role", "slider");
    bar.setAttribute("aria-label", label);
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "255");
    const marker = document.createElement("div");
    marker.className = "hcc-native-color-marker";
    bar.appendChild(marker);
    row.appendChild(bar);
    picker.appendChild(row);
    channels.push({ bar, marker });
    bar.addEventListener("mousedown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      if (colorDragCleanup) colorDragCleanup();
      const update = (moveEvent) => {
        const rect = bar.getBoundingClientRect();
        if (!rect.width) return;
        const value = Math.round(Math.max(0, Math.min(1, (moveEvent.clientX - rect.left) / rect.width)) * 255);
        const part = value.toString(16).padStart(2, "0").toUpperCase();
        color = color.slice(0, index * 2) + part + color.slice(index * 2 + 2);
        updatePicker();
      };
      const finish = (upEvent) => {
        update(upEvent);
        colorDragCleanup();
        command("borderColor", color);
      };
      colorDragCleanup = () => {
        document.removeEventListener("mousemove", update);
        document.removeEventListener("mouseup", finish);
        colorDragCleanup = null;
      };
      document.addEventListener("mousemove", update);
      document.addEventListener("mouseup", finish);
      update(event);
    });
  }
  picker.appendChild(hex);
  hex.addEventListener("click", (event) => event.stopPropagation());
  hex.addEventListener("change", () => {
    const value = hex.value.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{6}$/.test(value)) command("borderColor", value.toUpperCase());
    else {
      console.warn("[mod_hangar_carousel_classic] Invalid border color; expected six hexadecimal digits");
      updatePicker();
    }
  });
  updatePicker();
}

function renderNativeFilterPanel() {
  const popover = document.querySelector('[class*="FilterPopover_popover_"]');
  if (!popover) return;
  const nativeCategories = popover.querySelectorAll('[class*="FilterPopover_category_"]');
  if (!nativeCategories.length) return;
  const nativeContent = nativeCategories[nativeCategories.length - 1].parentElement;
  if (!nativeContent) return;

  let section = popover.querySelector(".hcc-native-section");
  if (!section) {
    section = document.createElement("div");
    section.className = "hcc-native-section";
    nativeContent.appendChild(section);
  }

  const signature = JSON.stringify([state.enabled, state.filters, state.activeFilters, state.sorting, state.actionCards, state.carousel, state.statsConfig, state.selectionBorder]);
  if (section.dataset.signature === signature) return;  // Early exit if no state change
  section.dataset.signature = signature;
  hideTooltip();
  
  // Clear listeners and content by replacing entire section
  const newSection = document.createElement("div");
  newSection.className = "hcc-native-section";
  newSection.dataset.signature = signature;
  
  const refresh = document.createElement("button");
  refresh.type = "button";
  refresh.className = "hcc-native-icon-button";
  setButtonSvg(refresh, REFRESH_ICON, "hcc-native-sort-svg");
  refresh.title = labels().refresh;
  refresh.setAttribute("aria-label", labels().refresh);
  bindTooltip(refresh, labels().refresh, "");
  newSection.appendChild(refresh);
  refresh.addEventListener("click", () => callCommand("onRefresh"));

  if (state.filtering?.enabled !== false && Array.isArray(state.filters) && state.filters.length) {
    addHeading(newSection, labels().filters, labels().filter_count_description);
    const filters = document.createElement("div");
    filters.className = "hcc-native-filters";
    newSection.appendChild(filters);
    const activeFilters = new Set(state.activeFilters || []);
    for (const filter of state.filters) {
      const filterId = String(filter.id || "");
      if (!filterId) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "hcc-native-filter";
      const active = filterId === "all" ? activeFilters.size === 0 : activeFilters.has(filterId);
      if (active) button.classList.add("hcc-native-filter--active");
      const title = labels()[`filter_${filterId}`] || filterId;
      setButtonIcon(button, filterId);
      if (filterId !== "all") {
        const badge = document.createElement("span");
        badge.className = "hcc-native-filter-badge";
        badge.textContent = String(filter.count || 0);
        button.appendChild(badge);
      }
      button.setAttribute("aria-label", title);
      button.setAttribute("aria-pressed", String(active));
      button.title = title;
      bindTooltip(button, title, `${filter.count || 0}`);
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        callCommand("onToggleFilter", { filterId });
      });
      filters.appendChild(button);
    }
  }

  const availableCriteria = state.sorting?.availableCriteria || state.sorting?.options;
  if (state.sorting?.enabled && Array.isArray(availableCriteria)) {
    addHeading(newSection, labels().sorting);
    const sorting = document.createElement("div");
    sorting.className = "hcc-native-sorting";
    newSection.appendChild(sorting);
    const activeCriteria = currentSortCriteria();
    for (const mode of availableCriteria) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "hcc-native-sort-button";
      const active = activeCriteria.some((criterion) => sortCriterionName(criterion) === mode);
      if (active) button.classList.add("hcc-native-sort-button--active");
      if (SORT_SVG_ICONS[mode]) {
        setButtonSvg(button, SORT_SVG_ICONS[mode], "hcc-native-sort-svg");
      } else {
        setButtonGlyph(button, SORT_ICONS[mode] || SORT_ICONS.default, "hcc-native-sort-glyph");
      }
      const title = labels()[`sort_${mode}`] || mode;
      button.setAttribute("aria-label", title);
      button.title = title;
      bindTooltip(button, title, active
        ? (state.sorting.descending ? labels().descending : labels().ascending)
        : "");
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const descending = Boolean(state.sorting.descending);
        const nextCriteria = active
          ? activeCriteria.filter((criterion) => sortCriterionName(criterion) !== mode)
          : [...activeCriteria, `${descending && mode !== "nation" && mode !== "type" ? "-" : ""}${mode}`];
        const payloadCriteria = nextCriteria;
        callCommand("onSetSorting", {
          mode: payloadCriteria.length ? sortCriterionName(payloadCriteria[0]) : "default",
          criteriaJson: JSON.stringify(payloadCriteria),
          descending
        });
      });
      sorting.appendChild(button);
    }
    const direction = document.createElement("button");
    direction.type = "button";
    direction.className = "hcc-native-sort-button hcc-native-sort-direction";
    setButtonGlyph(
      direction,
      state.sorting.descending ? SORT_DIRECTION_ICONS.descending : SORT_DIRECTION_ICONS.ascending,
      "hcc-native-sort-direction-glyph"
    );
    direction.title = state.sorting.descending ? labels().descending : labels().ascending;
    bindTooltip(direction, direction.title, labels()[`sort_${state.sorting.mode}`] || state.sorting.mode);
    direction.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const activeCriteria = currentSortCriteria();
      if (!activeCriteria.length) {
        callCommand("onSetSorting", {
          mode: "default",
          criteriaJson: "[]",
          descending: false
        });
        return;
      }
      const descending = !Boolean(state.sorting.descending);
      const criteria = activeCriteria.map((criterion) => {
        const name = sortCriterionName(criterion);
        if (name === "nation" || name === "type") return criterion;
        return `${descending ? "-" : ""}${name}`;
      });
      callCommand("onSetSorting", {
        mode: criteria.length ? sortCriterionName(criteria[0]) : "default",
        criteriaJson: JSON.stringify(criteria),
        descending
      });
    });
    sorting.appendChild(direction);
  }

  addHeading(newSection, labels().carousel_rows);
  const carouselRows = document.createElement("div");
  carouselRows.className = "hcc-native-carousel-rows";
  newSection.appendChild(carouselRows);
  const automaticRows = state.carousel?.mode === "auto";
  const activeRows = Math.max(1, Math.min(4, Number(state.carousel?.rows || 2)));
  const supportedRows = state.carousel?.supportedRows || [1, 2, 3, 4];
  for (const rows of [0, ...supportedRows]) {
    const automatic = Number(rows) === 0;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hcc-native-row-button";
    if ((automatic && automaticRows) || (!automatic && !automaticRows && Number(rows) === activeRows)) {
      button.classList.add("hcc-native-row-button--active");
    }
    button.innerHTML = carouselRowButtonContent(rows);
    const buttonTitle = automatic ? labels().carousel_auto : `${labels().carousel_rows}: ${rows}`;
    const buttonDescription = automatic ? labels().carousel_auto_description : labels().carousel_rows_description;
    button.setAttribute("aria-label", buttonTitle);
    button.title = buttonTitle;
    bindTooltip(button, buttonTitle, buttonDescription);
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      callCommand("onSetCarouselRows", { rows: Number(rows) });
    });
    carouselRows.appendChild(button);
  }
  renderCardAppearance(newSection);
  
  // Replace old section with new one (clears all old event listeners)
  if (colorDragCleanup) colorDragCleanup();
  section.parentElement.replaceChild(newSection, section);
}

function syncModel() {
  const model = findModel();
  if (!model) return;
  const stateJson = String(unwrap(model.stateJson) || "{}");
  const activeFiltersJson = String(unwrap(model.activeFiltersJson) || "[]");
  const stateChanged = stateJson !== lastStateJson;
  const activeFiltersChanged = activeFiltersJson !== lastActiveFiltersJson;
  if (!stateChanged && !activeFiltersChanged) return;
  lastStateJson = stateJson;
  lastActiveFiltersJson = activeFiltersJson;
  if (stateChanged) {
    try {
      const parsedState = JSON.parse(stateJson);
      // Validate payload structure for compatibility
      if (typeof parsedState !== "object" || !("version" in parsedState)) {
        console.warn("[mod_hangar_carousel_classic] Invalid payload structure; expected versioned object");
        state = { stats: {}, statsConfig: {}, sorting: {}, actionCards: {}, carousel: { rows: 2 }, filters: [], activeFilters: [], enabled: false, hangarActive: false };
        scheduleRender();
        return;
      }
      state = parsedState;
      state.hangarActive = parsedState.hangarActive !== false;
    } catch (error) {
      console.error("[mod_hangar_carousel_classic] Invalid state JSON", error);
      state = { stats: {}, statsConfig: {}, sorting: {}, actionCards: {}, carousel: { rows: 2 }, filters: [], activeFilters: [], enabled: false, hangarActive: false };
      scheduleRender();
      return;
    }
  }
  try {
    state.activeFilters = JSON.parse(activeFiltersJson);
  } catch (error) {
    state.activeFilters = [];
  }
  scheduleRender();
}

function start() {
  if (!ready || started || disposed || !document.body) return;
  started = true;
  observer = new MutationObserver(scheduleRender);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-test-id"]
  });
  engineApi = window.engine;
  engineApi.on("subViews.onAdded", syncModel);
  engineListenerBound = true;
  // Sync model every 1 second (matches Python refresh rate)
  syncIntervalId = window.setInterval(syncModel, 1000);
  // Vehicle cards can be mounted after the model state stops changing.
  renderIntervalId = window.setInterval(scheduleRender, 1000);
  syncModel();
  scheduleRender();
}

function stop() {
  if (!started) return;
  started = false;
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  if (syncIntervalId !== null) {
    window.clearInterval(syncIntervalId);
    syncIntervalId = null;
  }
  if (renderIntervalId !== null) {
    window.clearInterval(renderIntervalId);
    renderIntervalId = null;
  }
  if (renderFrameId !== null) {
    window.cancelAnimationFrame(renderFrameId);
    renderFrameId = null;
  }
  hideTooltip();
  clearGlobalDecorations();
  if (engineListenerBound) {
    engineApi.off("subViews.onAdded", syncModel);
    engineListenerBound = false;
  }
  engineApi = null;
}

function dispose() {
  if (disposed) return;
  disposed = true;
  stop();
  window.removeEventListener("pagehide", stop);
  window.removeEventListener("pageshow", start);
  if (window.__hccCarouselClassicLifecycle === lifecycle) {
    delete window.__hccCarouselClassicLifecycle;
  }
}

const lifecycle = { dispose };
const previousLifecycle = window.__hccCarouselClassicLifecycle;
if (previousLifecycle && typeof previousLifecycle.dispose === "function") {
  previousLifecycle.dispose();
}
window.__hccCarouselClassicLifecycle = lifecycle;
window.addEventListener("pagehide", stop);
window.addEventListener("pageshow", start);
engine.whenReady.then(() => {
  ready = true;
  start();
});
