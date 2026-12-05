import { trademarkAreaPage } from "./area-pages/trademark";

/**
 * P5-A3 · Trademark Registration in Pammal (/chennai/trademark-registration-in-pammal).
 * Generic page for every kind of business (no single niche). Content comes from area-pages/trademark.ts; only the area details
 * and the hero paragraph live here.
 */
export const trademarkPammalPage = trademarkAreaPage({
  id: "P5-A3",
  area: "Pammal",
  kicker: "Pammal, Chennai 600075",
  sub: "A trademark keeps your brand name yours across India. For businesses in Pammal, we check availability, file the application and follow it through.",
});
