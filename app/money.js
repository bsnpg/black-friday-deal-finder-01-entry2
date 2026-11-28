// Money helpers: every price on the site goes through these, so the
// numbers always agree with the two prices on the deal.

export function formatUSD(value) {
  const whole = Number.isInteger(value);
  return "$" + value.toLocaleString("en-US", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function saveAmount(deal) {
  return deal.was - deal.price;
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}
