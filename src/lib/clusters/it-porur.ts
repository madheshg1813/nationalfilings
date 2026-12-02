import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A7 · Income Tax Consultant in Porur (/chennai/income-tax-consultant-in-porur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itPorurPage = incomeTaxAreaPage({
  id: "P3-A7",
  area: "Porur",
  kicker: "Porur, Chennai 600116",
  sub: "From your annual return to replying to a tax notice, we look after income tax for individuals and businesses in Porur.",
});
