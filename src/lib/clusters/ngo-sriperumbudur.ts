import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A12 · NGO Registration in Sriperumbudur (/chennai/ngo-registration-in-sriperumbudur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoSriperumbudurPage = ngoAreaPage({
  id: "P4-A12",
  area: "Sriperumbudur",
  kicker: "Sriperumbudur, Kancheepuram",
  sub: "NGO registration in Sriperumbudur as a trust, society or Section 8 company, plus the approvals you need to receive donations and CSR funds.",
});
