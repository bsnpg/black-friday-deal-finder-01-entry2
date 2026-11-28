// Verdicts: the "is it really a deal" signal. The rule is mechanical and
// honest — NEW LOW only when a named source said so, STRONG at 40% off or
// more, ROUTINE otherwise. Rank order puts the real bargains first.

export const VERDICTS = ["NEW LOW", "STRONG", "ROUTINE"];

export const VERDICT_LABEL = {
  "NEW LOW": "New low",
  STRONG: "Strong price",
  ROUTINE: "Routine sale",
};

export const VERDICT_NOTE = {
  "NEW LOW": "Cheapest this product has ever been, per the named source.",
  STRONG: "A deep cut — 40% off list or more.",
  ROUTINE: "A normal sale price, not a record low.",
};

export function verdictRank(verdict) {
  return VERDICTS.indexOf(verdict);
}
