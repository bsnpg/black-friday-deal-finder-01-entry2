// Deal cards: one card per deal on the board. Everything a shopper needs
// to judge it at a glance — verdict stamp, sale price big, was price struck
// through, discount, dollars saved, evidence, checked time and source, and
// the store link. A card whose product is at other stores says so.

import { formatUSD, saveAmount } from "./money.js";
import { VERDICT_LABEL } from "./verdicts.js";
import { groupForDeal } from "./compare.js";
import { CHECKED_LABEL } from "./data.js";

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal, deals) {
  const group = groupForDeal(deals, deal);
  const others = group ? group.deals.filter((d) => d.id !== deal.id) : [];
  const alsoAt = others.length
    ? `<p class="also">Also at ${others
        .map((d) => `${esc(d.store)} ${formatUSD(d.price)}`)
        .join(" · ")} — <a href="#/deal/${deal.id}">compare</a></p>`
    : "";
  return `<article class="card verdict-${deal.verdict.toLowerCase().replace(/ /g, "-")}">
    <p class="stamp">${esc(deal.verdict)}</p>
    <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <p class="meta">${esc(deal.store)} · ${esc(deal.category)}</p>
    <p class="prices"><span class="sale">${formatUSD(deal.price)}</span> <s class="was">${formatUSD(deal.was)}</s> <span class="off">−${deal.discount}%</span></p>
    <p class="save">You save ${formatUSD(saveAmount(deal))}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    ${alsoAt}
    <p class="checked">Checked ${esc(CHECKED_LABEL)} · ${esc(deal.source)}</p>
    <p class="go"><a href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
  </article>`;
}

export function dealRows(deals, allDeals) {
  if (!deals.length) {
    return `<p class="empty">No deals match. Clear a filter or try another search.</p>`;
  }
  return deals.map((d) => dealCard(d, allDeals)).join("\n");
}
