import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A10 · NGO Registration in Gerugambakkam (/chennai/ngo-registration-in-gerugambakkam).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoGerugambakkamPage = ngoAreaPage({
  id: "P4-A10",
  area: "Gerugambakkam",
  kicker: "Gerugambakkam, Chennai",
  sub: "Give your social work a legal identity in Gerugambakkam. We draft the deed or bylaws, complete the registration and apply for tax exemption.",
});
