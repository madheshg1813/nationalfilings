import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A3 · Income Tax Consultant in Pammal (/chennai/income-tax-consultant-in-pammal).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itPammalPage = incomeTaxAreaPage({
  id: "P3-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "Stress-free income tax filing in Pammal. Share your documents and we prepare, review and file your return on time.",
});
