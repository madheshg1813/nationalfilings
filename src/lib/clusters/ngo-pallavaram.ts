import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A2 · NGO Registration in Pallavaram (/chennai/ngo-registration-in-pallavaram).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoPallavaramPage = ngoAreaPage({
  id: "P4-A2",
  area: "Pallavaram",
  kicker: "Pallavaram, Chengalpattu district",
  sub: "NGO registration in Pallavaram for groups of every kind. We set up the right legal structure and help you open a bank account and receive donations properly.",
});
