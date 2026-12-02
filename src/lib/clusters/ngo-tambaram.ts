import { ngoAreaPage } from "./area-pages/ngo";

/**
 * P4-A6 · NGO Registration in Tambaram (/chennai/ngo-registration-in-tambaram).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/ngo.ts; only the area details
 * and the hero paragraph live here.
 */
export const ngoTambaramPage = ngoAreaPage({
  id: "P4-A6",
  area: "Tambaram",
  kicker: "Tambaram, Chengalpattu",
  sub: "Whatever cause you work for, we register your NGO in Tambaram and guide you through tax exemption, donor approval and yearly compliance.",
});
