import { trademarkAreaPage } from "./area-pages/trademark";

/**
 * P5-A7 · Trademark Registration in Porur (/chennai/trademark-registration-in-porur).
 * Generic page for every kind of business (no single niche). Content comes from area-pages/trademark.ts; only the area details
 * and the hero paragraph live here.
 */
export const trademarkPorurPage = trademarkAreaPage({
  id: "P5-A7",
  area: "Porur",
  kicker: "Porur, Chennai 600116",
  sub: "From startups to established firms in Porur, we register trademarks for every kind of business, with clear advice on classes and costs.",
});
