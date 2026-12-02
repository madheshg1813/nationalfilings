import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A2 · Income Tax Consultant in Pallavaram (/chennai/income-tax-consultant-in-pallavaram).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itPallavaramPage = incomeTaxAreaPage({
  id: "P3-A2",
  area: "Pallavaram",
  kicker: "Pallavaram, Chennai",
  sub: "Income tax return filing, refunds and notice replies for taxpayers in Pallavaram, handled by experienced tax consultants.",
});
