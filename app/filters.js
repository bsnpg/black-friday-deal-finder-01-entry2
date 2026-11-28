// Filters, search and sort: pure functions over the deal list, so the
// board, the detail page and the tests all agree on what "filtered" means.

import { verdictRank } from "./verdicts.js";

export const CATEGORIES = [
  "TV",
  "Laptops",
  "Audio",
  "Phones",
  "Tablets",
  "Wearables",
  "Gaming",
  "Smart home",
  "Home",
  "Kitchen",
  "Toys",
  "Appliances",
];

export const STORES = ["Best Buy", "Amazon", "Walmart", "Target"];

export const DISCOUNT_BANDS = [
  { id: "all", label: "Any discount", test: () => true },
  { id: "50plus", label: "50% off or more", test: (d) => d.discount >= 50 },
  { id: "40to49", label: "40–49% off", test: (d) => d.discount >= 40 && d.discount < 50 },
  { id: "under40", label: "Under 40% off", test: (d) => d.discount < 40 },
];

export const SORTS = [
  { id: "discount", label: "Biggest discount", key: (d) => -d.discount },
  { id: "price", label: "Lowest price", key: (d) => d.price },
  { id: "verdict", label: "Best verdict first", key: (d) => verdictRank(d.verdict) * 1000 - d.discount },
  { id: "saving", label: "Most dollars saved", key: (d) => -(d.was - d.price) },
];

export function emptyFilters() {
  return { query: "", category: "all", store: "all", verdict: "all", band: "all", sort: "discount" };
}

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  const band = DISCOUNT_BANDS.find((b) => b.id === f.band) ?? DISCOUNT_BANDS[0];
  const filtered = deals.filter((d) => {
    if (q && !(d.title.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (f.category !== "all" && d.category !== f.category) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (f.verdict !== "all" && d.verdict !== f.verdict) return false;
    if (!band.test(d)) return false;
    return true;
  });
  const sort = SORTS.find((s) => s.id === f.sort) ?? SORTS[0];
  return [...filtered].sort((a, b) => {
    const ka = sort.key(a);
    const kb = sort.key(b);
    if (ka !== kb) return ka - kb;
    return b.discount - a.discount;
  });
}
