import { incomeTaxAreaPage } from "./area-pages/income-tax";

/**
 * P3-A5 · Income Tax Consultant in Chromepet (/chennai/income-tax-consultant-in-chromepet).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/income-tax.ts; only the area details
 * and the hero paragraph live here.
 */
export const itChromepetPage = incomeTaxAreaPage({
  id: "P3-A5",
  area: "Chromepet",
  kicker: "Chromepet, Chengalpattu",
  sub: "Filing your income tax return in Chromepet? We prepare it correctly, match it with your Form 26AS and AIS, and track your refund.",
});
