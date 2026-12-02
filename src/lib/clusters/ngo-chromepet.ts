import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A5 · NGO Registration in Chromepet (/chennai/ngo-registration-in-chromepet).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoChromepetPage = ngoAreaPage({
  id: "P4-A5",
  area: "Chromepet",
  kicker: "Chromepet, Chengalpattu",
  sub: "NGO registration in Chromepet for any cause. We help you choose between a trust, society and Section 8 company and handle the registration end to end.",
});
