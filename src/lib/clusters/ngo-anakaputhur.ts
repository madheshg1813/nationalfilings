import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A4 · NGO Registration in Anakaputhur (/chennai/ngo-registration-in-anakaputhur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoAnakaputhurPage = ngoAreaPage({
  id: "P4-A4",
  area: "Anakaputhur",
  kicker: "Anakaputhur, Chennai 600070",
  sub: "Want to start a charity in Anakaputhur? We register your NGO as a trust, society or Section 8 company and help you get 12A and 80G approval.",
});
