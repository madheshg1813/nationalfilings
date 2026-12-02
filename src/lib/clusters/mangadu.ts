import { companyAreaPage } from "./area-pages/company";

/**
 * P1-A8 · Company Registration in Mangadu (/chennai/company-registration-in-mangadu).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/company.ts; only the area details
 * and the hero paragraph live here.
 */
export const mangaduPage = companyAreaPage({
  id: "P1-A8",
  area: "Mangadu",
  kicker: "Mangadu, Kancheepuram district",
  sub: "Whatever your business, we help you register it in Mangadu as a company, LLP or firm, with clear guidance on documents, costs and timelines before we begin.",
});
