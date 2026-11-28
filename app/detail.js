// Deal detail page: one deal, big. The price block, the verdict with its
// evidence, the cross-store comparison table when the same product is at
// more than one store, and the source + checked time so a shopper can see
// exactly where the price was read.

import { formatUSD, saveAmount } from "./money.js";
import { VERDICT_LABEL, VERDICT_NOTE } from "./verdicts.js";
import { groupForDeal } from "./compare.js";
import { CHECKED_LABEL } from "./data.js";

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealPage(deal, deals) {
  const group = groupForDeal(deals, deal);
  const compare = group
    ? `<section class="compare">
      <h2>Same product, other stores</h2>
      <table>
        <thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th>Verdict</th><th></th></tr></thead>
        <tbody>${group.deals
          .map(
            (d) => `<tr${d.id === deal.id ? ' class="here"' : ""}>
              <td>${esc(d.store)}</td>
              <td class="num">${formatUSD(d.price)}</td>
              <td class="num"><s>${formatUSD(d.was)}</s></td>
              <td class="num">−${d.discount}%</td>
              <td>${esc(d.verdict)}</td>
              <td>${d.id === deal.id ? "This listing" : `<a href="#/deal/${d.id}">View</a>`}</td>
            </tr>`,
          )
          .join("\n")}</tbody>
      </table>
      <p class="note">Every price above was read from the named source on 28 Nov 2026.</p>
    </section>`
    : "";
  return `<article class="detail">
    <p class="back"><a href="#/">← All 36 deals</a></p>
    <p class="stamp big">${esc(deal.verdict)} — ${esc(VERDICT_LABEL[deal.verdict])}</p>
    <h2>${esc(deal.title)}</h2>
    <p class="meta">${esc(deal.store)} · ${esc(deal.category)}</p>
    <p class="prices big"><span class="sale">${formatUSD(deal.price)}</span> <s class="was">${formatUSD(deal.was)}</s> <span class="off">−${deal.discount}%</span></p>
    <p class="save big">You save ${formatUSD(saveAmount(deal))}</p>
    <p class="evidence big">${esc(deal.evidence)}. ${esc(VERDICT_NOTE[deal.verdict])}</p>
    <p class="go big"><a href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
    <p class="checked">Price checked ${esc(CHECKED_LABEL)}. Source: ${esc(deal.source)}. Prices were read 28 Nov 2026 and may have changed since.</p>
    ${compare}
  </article>`;
}

export function missingPage() {
  return `<p class="empty">That deal is not in the ledger. <a href="#/">Back to all deals</a>.</p>`;
}
