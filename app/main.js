// Deal Ledger router: the board, one deal, the new-lows board and the
// method page, on hash routes. The board's search and filters re-render
// the grid in place; the route only changes for a new page.
//
//   #/            the board, biggest discount first
//   #/deal/<id>   one deal, with its cross-store table
//   #/new-lows    the board with the NEW LOW filter on
//   #/method      how we checked
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CHECKED_LABEL } from "./data.js";
import { CATEGORIES, STORES, DISCOUNT_BANDS, SORTS, emptyFilters, applyFilters } from "./filters.js";
import { VERDICTS, VERDICT_LABEL } from "./verdicts.js";
import { dealRows } from "./cards.js";
import { dealPage, missingPage } from "./detail.js";
import { methodPage } from "./method.js";

const app = document.getElementById("app");

function chipGroup(name, options, current, allLabel) {
  const all = `<button type="button" class="chip${current === "all" ? " on" : ""}" data-${name}="all">${allLabel}</button>`;
  return all + options.map((o) => {
    const value = typeof o === "string" ? o : o.id;
    const label = typeof o === "string" ? o : o.label;
    return `<button type="button" class="chip${current === value ? " on" : ""}" data-${name}="${value}">${label}</button>`;
  }).join("");
}

function boardHTML(f) {
  return `<section class="controls">
    <label class="search">Search <input id="q" type="search" placeholder="TV, AirPods, vacuum…" value="${f.query.replace(/"/g, "&quot;")}" autocomplete="off"></label>
    <div class="chips" role="group" aria-label="Category">${chipGroup("category", CATEGORIES, f.category, "All categories")}</div>
    <div class="chips" role="group" aria-label="Store">${chipGroup("store", STORES, f.store, "All stores")}</div>
    <div class="chips" role="group" aria-label="Verdict">${chipGroup("verdict", VERDICTS, f.verdict, "Any verdict")}</div>
    <div class="row">
      <label>Discount <select id="band">${DISCOUNT_BANDS.map((b) => `<option value="${b.id}"${f.band === b.id ? " selected" : ""}>${b.label}</option>`).join("")}</select></label>
      <label>Sort by <select id="sort">${SORTS.map((s) => `<option value="${s.id}"${f.sort === s.id ? " selected" : ""}>${s.label}</option>`).join("")}</select></label>
    </div>
  </section>
  <p id="result-count" class="result-count"></p>
  <section class="grid" id="grid"></section>`;
}

function paintGrid(f) {
  const shown = applyFilters(deals, f);
  const grid = document.getElementById("grid");
  const count = document.getElementById("result-count");
  if (grid) grid.innerHTML = dealRows(shown, deals);
  if (count) count.textContent = `${shown.length} of ${deals.length} deals — sorted by ${SORTS.find((s) => s.id === f.sort).label.toLowerCase()}`;
}

function renderBoard(f) {
  document.title = "Deal Ledger — 36 verified Black Friday deals";
  app.innerHTML = boardHTML(f);
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    f.query = q.value;
    paintGrid(f);
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      for (const key of ["category", "store", "verdict"]) {
        if (chip.dataset[key] !== undefined) f[key] = chip.dataset[key];
      }
      renderBoard(f);
    });
  });
  document.getElementById("band").addEventListener("change", (e) => {
    f.band = e.target.value;
    paintGrid(f);
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    f.sort = e.target.value;
    paintGrid(f);
  });
  paintGrid(f);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash;
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Ledger`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else if (hash === "#/method") {
    document.title = "How we checked | Deal Ledger";
    app.innerHTML = methodPage();
  } else if (hash === "#/new-lows") {
    const f = emptyFilters();
    f.verdict = "NEW LOW";
    renderBoard(f);
  } else {
    renderBoard(emptyFilters());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
