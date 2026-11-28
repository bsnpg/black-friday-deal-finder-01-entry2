// How we checked: the method page. It names the sources, states the
// verdict rule, and is honest that prices were read on one day and move.

import { CHECKED_LABEL } from "./data.js";

export function methodPage() {
  return `<article class="method">
    <p class="back"><a href="#/">← All 36 deals</a></p>
    <h2>How we checked</h2>
    <p>Every price in this ledger was read by the agent from a named source
    on <strong>${CHECKED_LABEL}</strong>. Nothing here is copied from a
    store's own marketing, and no price was guessed.</p>
    <h3>Sources</h3>
    <ul>
      <li>The Shortcut — Black Friday deals (prices checked Fri 27 Nov afternoon)</li>
      <li>QRazy Deals, YouTube Pt 1 — prices checked live on the store's own page, 27 Nov 2026</li>
      <li>9to5Toys — Best Buy Black Friday main event</li>
      <li>9to5Mac — Amazon Black Friday Week, Day 7</li>
      <li>Product Bible — Amazon Black Friday deals 2026</li>
      <li>Slickdeals — front page</li>
    </ul>
    <h3>The verdict rule</h3>
    <ul>
      <li><strong>New low</strong> — a named source says it is the all-time low, the lowest ever, or the lowest price yet.</li>
      <li><strong>Strong price</strong> — 40% off list or more.</li>
      <li><strong>Routine sale</strong> — under 40% off and not a new low. A normal sale, not a record.</li>
    </ul>
    <p>Each deal's discount was recomputed from its two prices; all 36 check
    out. Links go to the store's search for the product (or, where a source
    showed a complete product link, straight to the product).</p>
    <p class="note">Prices were read ${CHECKED_LABEL} and may have changed
    since. A deal that has sold out or moved at the store is no longer the
    price written here.</p>
  </article>`;
}
