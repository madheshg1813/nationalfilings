import { pfEsiAreaPage } from "./area-pages/pf-esi";

/**
 * P6-A3 · PF and ESI Consultant in Pammal (/chennai/pf-esi-consultant-in-pammal).
 * Generic page for every kind of employer (no single niche). Content comes from area-pages/pf-esi.ts; only the area details
 * and the hero paragraph live here.
 */
export const pfEsiPammalPage = pfEsiAreaPage({
  id: "P6-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "Send us your salary sheet from Pammal and leave the rest to us. PF and ESI are calculated, checked and filed before the 15th of every month.",
});
