import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A9 · NGO Registration in Poonamallee (/chennai/ngo-registration-in-poonamallee).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoPoonamalleePage = ngoAreaPage({
  id: "P4-A9",
  area: "Poonamallee",
  kicker: "Poonamallee, Tiruvallur",
  sub: "From choosing a structure to getting 80G approval, we take care of NGO registration in Poonamallee so you can focus on your work.",
});
