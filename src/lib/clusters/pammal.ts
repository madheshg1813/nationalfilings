import { companyAreaPage } from "./area-pages/company";

/**
 * P1-A3 · Company Registration in Pammal (/chennai/company-registration-in-pammal).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/company.ts; only the area details
 * and the hero paragraph live here.
 */
export const pammalPage = companyAreaPage({
  id: "P1-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "Starting small or planning big, we set up your business in Pammal with the structure that suits it today and leaves room to grow.",
});
