import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A9 · Income Tax Consultant in Poonamallee (/chennai/income-tax-consultant-in-poonamallee).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itPoonamalleePage = incomeTaxAreaPage({
  id: "P3-A9",
  area: "Poonamallee",
  kicker: "Poonamallee, Tiruvallur",
  sub: "Tax returns, tax planning and TDS compliance for individuals and businesses in Poonamallee, with clear advice on the old and new tax regimes.",
});
