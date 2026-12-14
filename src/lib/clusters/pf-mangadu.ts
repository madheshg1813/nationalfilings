import { pfEsiAreaPage } from "./area-pages/pf-esi";

/**
 * P6-A8 · PF and ESI Consultant in Mangadu (/chennai/pf-esi-consultant-in-mangadu).
 * Generic page for every kind of employer (no single niche). Content comes from area-pages/pf-esi.ts; only the area details
 * and the hero paragraph live here.
 */
export const pfEsiMangaduPage = pfEsiAreaPage({
  id: "P6-A8",
  area: "Mangadu",
  kicker: "Mangadu, Kancheepuram district",
  sub: "Your employees in Mangadu count on their PF savings and ESI cover. We make sure both are registered, paid and recorded properly each month.",
});
