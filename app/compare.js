// Cross-store comparison: the same product sold at more than one store.
// Groups deals by a normalised title (lowercase, no store-specific suffix),
// so the board can show "also at X for $Y" and the detail page can show a
// proper comparison table.

export function normalTitle(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function crossStoreGroups(deals) {
  const byTitle = new Map();
  for (const d of deals) {
    const key = normalTitle(d.title);
    if (!byTitle.has(key)) byTitle.set(key, []);
    byTitle.get(key).push(d);
  }
  const groups = [];
  for (const [key, list] of byTitle) {
    const stores = new Set(list.map((d) => d.store));
    if (stores.size > 1) groups.push({ key, title: list[0].title, deals: list });
  }
  return groups;
}

export function groupForDeal(deals, deal) {
  return crossStoreGroups(deals).find((g) => g.deals.some((d) => d.id === deal.id)) ?? null;
}
