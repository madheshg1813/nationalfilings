import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A1 · NGO Registration in Kundrathur (/chennai/ngo-registration-in-kundrathur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoKundrathurPage = ngoAreaPage({
  id: "P4-A1",
  area: "Kundrathur",
  kicker: "Kundrathur, Chennai 600069",
  sub: "Register your trust, society or Section 8 company in Kundrathur with guidance from our local office, from drafting to tax approvals.",
});
