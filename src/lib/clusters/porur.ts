import { companyAreaPage } from "./area-pages/company";

/**
 * P1-A7 · Company Registration in Porur (/chennai/company-registration-in-porur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/company.ts; only the area details
 * and the hero paragraph live here.
 */
export const porurPage = companyAreaPage({
  id: "P1-A7",
  area: "Porur",
  kicker: "Porur, Chennai 600116",
  sub: "Ready to make your business official in Porur? We guide you through choosing a structure, collecting documents and getting your incorporation certificate.",
});
