import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A6 · Income Tax Consultant in Tambaram (/chennai/income-tax-consultant-in-tambaram).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itTambaramPage = incomeTaxAreaPage({
  id: "P3-A6",
  area: "Tambaram",
  kicker: "Tambaram, Chengalpattu",
  sub: "Accurate income tax filing in Tambaram for every taxpayer, from first-time filers to established businesses, with help whenever the department writes to you.",
});
