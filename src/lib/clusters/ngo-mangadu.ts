import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A8 · NGO Registration in Mangadu (/chennai/ngo-registration-in-mangadu).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoMangaduPage = ngoAreaPage({
  id: "P4-A8",
  area: "Mangadu",
  kicker: "Mangadu, Kancheepuram district",
  sub: "Turning a good cause into a registered NGO in Mangadu is simpler than it looks. We prepare the documents, file the registration and handle 12A and 80G.",
});
