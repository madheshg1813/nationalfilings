import { pfEsiAreaPage } from "./area-pages/pf-esi";

/**
 * P6-A7 · PF and ESI Consultant in Porur (/chennai/pf-esi-consultant-in-porur).
 * Generic page for every kind of employer (no single niche). Content comes from area-pages/pf-esi.ts; only the area details
 * and the hero paragraph live here.
 */
export const pfEsiPorurPage = pfEsiAreaPage({
  id: "P6-A7",
  area: "Porur",
  kicker: "Porur, Chennai 600116",
  sub: "One contact for PF and ESI in Porur: registration, new joiners, leavers, monthly returns and a clear answer whenever the rules confuse you.",
});
