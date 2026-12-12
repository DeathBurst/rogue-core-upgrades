import {
  rarityColors,
  requiredColumns,
  dataFile,
  positiveValueColor,
} from "./config.js";

import {
  TAG_TAXONOMY,
  CATEGORY_LAYOUT,
  CATEGORY_ICONS,
  TAG_SORT_WEIGHTS
} from "./taxonomy.js";

import {
  categoriesForTag
} from "./tag-rules.js";

'use strict';

document.documentElement.style.setProperty(
  "--positive-value-color",
  positiveValueColor
);

let allRows = [];
let descriptionMode = "ingame";
let standardizedKey = null;
const $ = id => document.getElementById(id);





function processCSVResults(results) {
  const missing = requiredColumns.filter(
    header => !results.meta.fields.includes(header)
  );

  if (missing.length) {
    $("summary").textContent =
      `Missing CSV column(s): ${missing.join(", ")}`;
    return;
  }

  allRows = results.data;

  standardizedKey = results.meta.fields.find(
    field =>
      field.toLocaleLowerCase() === "standardized description"
  ) || null;

  if (!standardizedKey) descriptionMode = "ingame";
  updateDescriptionModeButton();

  buildFilters();
  $("search").disabled = false;
  $("clearTags").disabled = false;

  applyFilters();
}

function updateDescriptionModeButton() {
  const button = $("descriptionMode");
  const standardized = descriptionMode === "standardized";

  button.hidden = !standardizedKey;
  button.disabled = !standardizedKey;
  button.textContent = standardized
    ? "Standardized"
    : "In-game";
  button.setAttribute(
    "aria-pressed",
    String(standardized)
  );
  button.title = standardized
    ? "Showing standardized descriptions. Click for in-game text."
    : "Showing in-game descriptions. Click for standardized text.";
}

$("descriptionMode").addEventListener("click", () => {
  if (!standardizedKey) return;

  descriptionMode =
    descriptionMode === "ingame"
      ? "standardized"
      : "ingame";

  updateDescriptionModeButton();
  applyFilters();
});

$("csvFile").addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  // Clear the picker so re-selecting the same file fires "change" again.
  event.target.value = "";

  Papa.parse(file, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: header =>
      header.trim().replace(/^\uFEFF/, ""),

    complete: processCSVResults,

    error: error => {
      $("summary").textContent =
        `Could not read CSV: ${error.message}`;
    }
  });
});
function setAllRarities(checked) {
  document.querySelectorAll('.rarity-filter').forEach(box => {
    box.checked = checked;
  });

  applyFilters();
}
$('selectAllRarities').addEventListener('click', () => {
  setAllRarities(true);
});
$('selectNoRarities').addEventListener('click', () => {
  setAllRarities(false);
});
$('search').addEventListener('input', applyFilters);
$('clearTags').addEventListener('click', () => {
  document.querySelectorAll(".tag-filter")
    .forEach(button =>
      setTagState(button, "neutral")
    );

  updateAllCategoryStates();
  applyFilters();
});

function normaliseTag(tag) {
  return String(tag || '').trim().toLocaleLowerCase();
}
function parseTags(value) {
  return String(value || '').split(',').map(tag => tag.trim()).filter(Boolean);
}
function parseRarities(value) {
  return String(value || '')
    .split(',')
    .map(rarity => rarity.trim())
    .filter(Boolean);
}
function buildFilters() {
  const rarities = Object.entries(rarityColors).map(([name, color]) => ({
    name,
    color
  }));

$('rarityFilters').replaceChildren(...rarities.map(({name, color}) => {
  const label = document.createElement('label');
  label.className = 'rarity-label';
  label.style.color = color;
  label.style.fontWeight = 'bold';

  const box = document.createElement('input');
  box.type = 'checkbox';
  box.className = 'rarity-filter';
  box.value = name;
  box.checked = true;
  box.addEventListener('change', applyFilters);

  label.append(box, document.createTextNode(name));
  return label;
}));

  // Merge tags case-insensitively while retaining the first spelling seen for display.
  const tagsByKey = new Map();
  allRows.forEach(row => new Set(parseTags(row.Tag).map(normaliseTag)).forEach(key => {
    if (!key) return;
    const display = parseTags(row.Tag).find(tag => normaliseTag(tag) === key) || key;
    const entry = tagsByKey.get(key) || {key, display, count: 0};
    entry.count += 1;
    tagsByKey.set(key, entry);
  }));

  const tagsByCategory = new Map();

  function addCategory(name) {
    if (!tagsByCategory.has(name)) {
      tagsByCategory.set(name, []);
    }
  }

  function registerCategories(node) {
    for (const [name, children] of Object.entries(node)) {
      addCategory(name);
      registerCategories(children);
    }
  }

  registerCategories(TAG_TAXONOMY);

  for (const entry of tagsByKey.values()) {
    for (const category of categoriesForTag(entry.key)) {
      addCategory(category);
      tagsByCategory.get(category).push(entry);
    }
  }

  const weightOf = tag =>
    TAG_SORT_WEIGHTS.find(rule => rule.test(tag))?.weight ?? 0;

  for (const entries of tagsByCategory.values()) {
    entries.sort((a, b) =>
      (weightOf(a.display) - weightOf(b.display)) ||
      a.display.localeCompare(
        b.display,
        undefined,
        {sensitivity: "base"}
      )
    );
  }

  function makeTagButton(entry, category) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "tag-filter";
    button.dataset.tag = entry.key;
    button.dataset.category = category;
    button.dataset.display = entry.display;

    button.addEventListener("click", () => {
      const next = {
        neutral: "include",
        include: "exclude",
        exclude: "neutral"
      }[button.dataset.state];

      // Only this displayed instance changes.
      setTagState(button, next);
      updateAllCategoryStates();
      applyFilters();
    });

    setTagState(button, "neutral", entry.count);

    return button;
  }

  function buildCategory(name, children, isRoot = false) {
    const section = document.createElement("section");

    section.className =
      "taxonomy-category" +
      (isRoot ? " root-category" : "");

    const heading = document.createElement("div");
    heading.className = "taxonomy-heading";

    const categoryButton = document.createElement("button");
    categoryButton.type = "button";
    categoryButton.className = "category-filter";
    categoryButton.dataset.state = "neutral";
    categoryButton.textContent = "○";
    categoryButton.title =
      `Change every tag control under ${name}`;

    const icon = CATEGORY_ICONS[name];

    const title = icon
      ? document.createElement("img")
      : document.createElement("strong");

    if (icon) {
      title.src = icon.src;
      title.alt = icon.label;
      title.title = icon.label;
      title.className = "taxonomy-icon";
    } else {
      title.textContent = name;
    }

    heading.append(categoryButton, title);

    const contents = document.createElement("div");
    contents.className = "taxonomy-children";

    const tagContainer = document.createElement("div");
    tagContainer.className = "taxonomy-leaves";

    const entries = tagsByCategory.get(name) || [];

    tagContainer.replaceChildren(
      ...entries.map(entry =>
        makeTagButton(entry, name)
      )
    );

    if (entries.length) {
      contents.appendChild(tagContainer);
    }

    for (const [childName, grandchildren] of
         Object.entries(children)) {
      contents.appendChild(
        buildCategory(childName, grandchildren)
      );
    }

    categoryButton.addEventListener("click", () => {
      const descendantButtons = [
        ...section.querySelectorAll(".tag-filter")
      ];

      const next = {
        neutral: "include",
        include: "exclude",
        exclude: "neutral",
        mixed: "include"
      }[categoryButton.dataset.state];

      descendantButtons.forEach(button => {
        setTagState(button, next);
      });

      updateAllCategoryStates();
      applyFilters();
    });

    section.append(heading, contents);

    return section;
  }

  const topLevelCategories =
  Object.entries(TAG_TAXONOMY).map(
    ([name, children]) => {
      const section =
        buildCategory(name, children, true);

      const layout =
        CATEGORY_LAYOUT[name] || {
          gridArea: "",
          layout: "tree"
        };

      if (layout.gridArea) {
        section.style.gridArea = layout.gridArea;
      }

      section.classList.add(
        `layout-${layout.layout}`
      );

      return section;
    }
  );

$("tagFilters").replaceChildren(
  ...topLevelCategories
);

  updateAllCategoryStates();


}
function setTagState(button, state, count) {
  button.dataset.state = state;

  if (count !== undefined) {
    button.dataset.count = count;
  }

  const symbols = {
    neutral: "○",
    include: "✓",
    exclude: "✕"
  };

  const meanings = {
    neutral: "ignored",
    include: "included",
    exclude: "excluded"
  };

  const display =
    button.dataset.display ||
    button.dataset.tag;

  const displayedCount =
    button.dataset.count || "0";

  button.replaceChildren();

  const symbol = document.createElement("span");
  symbol.className = "tag-state-symbol";
  symbol.textContent = symbols[state];

  const label = document.createElement("span");
  label.className = "tag-label";
  label.textContent = display;

  const countSpan = document.createElement("span");
  countSpan.className = "tag-count";
  countSpan.textContent = `(${displayedCount})`;

  button.append(symbol, label, countSpan);

  button.title =
    `${display}: ${meanings[state]}. Click to change.`;

  button.setAttribute(
    "aria-pressed",
    state === "neutral" ? "false" : "true"
  );
}

function updateCategoryState(section) {
  const categoryButton = section.querySelector(
    ":scope > .taxonomy-heading > .category-filter"
  );

  const tagButtons = [
    ...section.querySelectorAll(".tag-filter")
  ];

  const states = new Set(
    tagButtons.map(button => button.dataset.state)
  );

  let state = "neutral";

  if (states.size > 1) {
    state = "mixed";
  } else if (states.size === 1) {
    state = [...states][0];
  }

  const symbols = {
    neutral: "○",
    include: "✓",
    exclude: "✕",
    mixed: "◐"
  };

  categoryButton.dataset.state = state;
  categoryButton.textContent = symbols[state];
}

function updateAllCategoryStates() {
  const sections = [
    ...document.querySelectorAll(
      ".taxonomy-category"
    )
  ];

  sections.reverse().forEach(updateCategoryState);
}

function updateDynamicTagCounts(filteredRows, includeFiltersActive, excludeFiltersActive) {
  const counts = new Map();

  filteredRows.forEach(row => {
    // A tag is counted at most once per upgrade.
    const rowTags = new Set(
      parseTags(row.Tag).map(normaliseTag)
    );

    rowTags.forEach(tag => {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    });
  });

  document.querySelectorAll(".tag-filter").forEach(button => {
    const count = counts.get(button.dataset.tag) || 0;
    const countElement = button.querySelector(".tag-count");

    if (countElement) {
      countElement.textContent = `(${count})`;
    }

    button.classList.toggle(
      "has-filtered-results",
      includeFiltersActive && count > 0
    );

    button.classList.toggle(
      "has-no-filtered-results",
      (includeFiltersActive || excludeFiltersActive) && count === 0
    );
  });
}

function applyFilters() {
  const enabledRarities = new Set([...document.querySelectorAll('.rarity-filter:checked')].map(x => x.value));

  const effectiveStates = new Map();

  document.querySelectorAll(".tag-filter").forEach(button => {
    const tag = button.dataset.tag;
    const state = button.dataset.state;
    const previous = effectiveStates.get(tag) || "neutral";

    if (state === "exclude") {
      effectiveStates.set(tag, "exclude");
    } else if (
      state === "include" &&
      previous !== "exclude"
    ) {
      effectiveStates.set(tag, "include");
    } else if (!effectiveStates.has(tag)) {
      effectiveStates.set(tag, "neutral");
    }
  });

  const included = new Set();
  const excluded = new Set();

  for (const [tag, state] of effectiveStates) {
    if (state === "exclude") {
      excluded.add(tag);
    } else if (state === "include") {
      included.add(tag);
    }
  }

  const query = $('search').value.trim().toLocaleLowerCase();

  // Includes highlight matching tags; excludes only dim tags with no results.
  const includeFiltersActive = included.size > 0;
  const excludeFiltersActive = excluded.size > 0;
  const filtered = allRows.filter(row => {
    const rowRarities = parseRarities(row.Rarity);

    if (!rowRarities.some(rarity => enabledRarities.has(rarity))) return false;
    const rowTags = new Set(parseTags(row.Tag).map(normaliseTag));

    if (
      included.size &&
      ![...included].some(tag => rowTags.has(tag))
    ) {
      return false;
    }

    if (
      [...excluded].some(tag => rowTags.has(tag))
    ) {
      return false;
    }

    const haystack = [
      row.Names,
      row.Description,
      standardizedKey ? row[standardizedKey] : "",
      row['Additional Notes'],
      row.Tag
    ]
      .map(value => String(value || '')).join(' ').toLocaleLowerCase();
    return !query || haystack.includes(query);
  });
  renderTable(filtered);
  updateDynamicTagCounts(filtered, includeFiltersActive, excludeFiltersActive);
  
  $("summary").textContent =
    `${filtered.length} of ${allRows.length} upgrades shown`;
}

function appendTextWithPositiveValues(element, value) {
  const text = String(value || "");
  const pattern = /\+[^\s,;:!?()[\]{}]+/g;

  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    element.append(
      document.createTextNode(
        text.slice(lastIndex, match.index)
      )
    );

    const span = document.createElement("span");
    span.className = "positive-value";
    span.textContent = match[0];

    element.append(span);

    lastIndex = match.index + match[0].length;
  }

  element.append(
    document.createTextNode(text.slice(lastIndex))
  );
}

function buildRowIcons(tagValue) {
  const seen = new Set();
  const wrap = document.createElement("span");
  wrap.className = "row-icons";

  for (const tag of parseTags(tagValue)) {
    for (const category of categoriesForTag(tag)) {
      const icon = CATEGORY_ICONS[category];
      if (!icon || seen.has(category)) continue;
      seen.add(category);

      const img = document.createElement("img");
      img.src = icon.src;
      img.alt = icon.label;
      img.title = icon.label;
      wrap.append(img);
    }
  }

  return wrap.childElementCount ? wrap : null;
}

function descriptionForRow(row) {
  if (descriptionMode === "standardized" && standardizedKey) {
    const standardized =
      String(row[standardizedKey] || "").trim();

    if (standardized) return standardized;
  }

  return row.Description;
}

function renderTable(rows) {
  const fragment = document.createDocumentFragment();
  rows.forEach(row => {
    const tr = document.createElement('tr');
    const values = [row.Rarity, row.Names, descriptionForRow(row), row.Tag, row['Additional Notes']];
    const classes = ['rarity', 'name', 'description', 'tags', 'notes'];
    values.forEach((value, i) => {
      const td = document.createElement("td");
      td.className = classes[i];

      if (i === 0) {
        const rowRarities = parseRarities(value);

        rowRarities.forEach((rarity, index) => {
          if (index > 0) {
            td.appendChild(document.createElement("br"));
          }

          const span = document.createElement("span");
          span.textContent = rarity;

          if (rarityColors[rarity]) {
            span.style.color = rarityColors[rarity];
            span.style.fontWeight = "bold";
          }

          td.appendChild(span);
        });
      } else {
        if (i === 2) {
          const icons = buildRowIcons(row.Tag);
          if (icons) td.appendChild(icons);
        }
        appendTextWithPositiveValues(td, value);
      }

      tr.appendChild(td);
    });
    fragment.appendChild(tr);
  });
  $('tableBody').replaceChildren(fragment);
}

Papa.parse(dataFile, {
  download: true,
  header: true,
  skipEmptyLines: "greedy",
  transformHeader: header =>
    header.trim().replace(/^\uFEFF/, ""),

  complete: processCSVResults,

  error: error => {
    $("summary").textContent =
      `Could not load upgrades.csv: ${error.message}`;
  }
});