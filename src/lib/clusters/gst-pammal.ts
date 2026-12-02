import { gstAreaPage } from "./area-pages/gst";

/**
 * P2-A3 · GST Consultant in Pammal (/chennai/gst-consultant-in-pammal).
 * Generic page for every kind of client (no single niche). Content comes from area-pages/gst.ts; only the area details
 * and the hero paragraph live here.
 */
export const gstPammalPage = gstAreaPage({
  id: "P2-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "GST made easy for businesses in Pammal. We file your returns on time, track your input credit and remind you before every due date.",
});
