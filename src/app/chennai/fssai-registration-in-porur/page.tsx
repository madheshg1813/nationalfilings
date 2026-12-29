import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiPorurPage as data } from "@/lib/clusters/fssai/porur";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A7 · FSSAI Registration in Porur (area page under L2). Primary keyword: "fssai registration in porur".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Porur",
  // Home › FSSAI Registration › Porur
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Porur", path: route.path }],
  service: { name: "FSSAI Registration in Porur", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function PorurFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
