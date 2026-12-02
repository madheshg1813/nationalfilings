import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A3 · NGO Registration in Pammal (/chennai/ngo-registration-in-pammal).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoPammalPage = ngoAreaPage({
  id: "P4-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "Start your NGO in Pammal on a strong footing. We handle trust deeds, society bylaws or Section 8 incorporation, along with tax registrations.",
});
