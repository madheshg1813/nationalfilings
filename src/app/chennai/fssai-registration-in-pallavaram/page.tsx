import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiPallavaramPage as data } from "@/lib/clusters/fssai/pallavaram";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A2 · FSSAI Registration in Pallavaram (area page under L2). Primary keyword: "fssai registration in pallavaram".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Pallavaram",
  // Home › FSSAI Registration › Pallavaram
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Pallavaram", path: route.path }],
  service: { name: "FSSAI Registration in Pallavaram", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function PallavaramFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
