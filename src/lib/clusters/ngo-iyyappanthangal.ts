import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A11 · NGO Registration in Iyyappanthangal (/chennai/ngo-registration-in-iyyappanthangal).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoIyyappanthangalPage = ngoAreaPage({
  id: "P4-A11",
  area: "Iyyappanthangal",
  kicker: "Iyyappanthangal, Chennai 600056",
  sub: "We register NGOs in Iyyappanthangal and take them through 12A, 80G, NGO Darpan and CSR-1, so donors and funders can support you with confidence.",
});
