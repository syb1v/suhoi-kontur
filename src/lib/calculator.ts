export type Drainage = "free" | "well" | "pump";

export const calculateEstimate = (
  length: number,
  drainage: Drainage,
  ratePerMeter = 3500,
  minPrice = 200000,
) => {
  const rate = Number.isFinite(ratePerMeter) && ratePerMeter > 0 ? ratePerMeter : 3500;
  const floor = Number.isFinite(minPrice) && minPrice > 0 ? minPrice : 200000;
  const surcharge = { free: 0, well: 35000, pump: 65000 }[drainage];
  const total = Math.max(floor, length * rate + surcharge);
  return { total, min: Math.round(total * 0.9), max: Math.round(total * 1.1) };
};
