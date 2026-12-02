import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A8 · Income Tax Consultant in Mangadu (/chennai/income-tax-consultant-in-mangadu).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itMangaduPage = incomeTaxAreaPage({
  id: "P3-A8",
  area: "Mangadu",
  kicker: "Mangadu, Kancheepuram district",
  sub: "Whatever your source of income, we file your income tax return in Mangadu with every eligible deduction and exemption claimed.",
});
