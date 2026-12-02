import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A7 · NGO Registration in Porur (/chennai/ngo-registration-in-porur).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoPorurPage = ngoAreaPage({
  id: "P4-A7",
  area: "Porur",
  kicker: "Porur, Chennai 600116",
  sub: "Register your NGO in Porur and give donors a reason to trust you. We handle registration, 12A, 80G and NGO Darpan in one place.",
});
