import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiPoonamalleePage as data } from "@/lib/clusters/fssai/poonamallee";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A9 · FSSAI Registration in Poonamallee (area page under L2). Primary keyword: "fssai registration in poonamallee".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Poonamallee",
  // Home › FSSAI Registration › Poonamallee
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Poonamallee", path: route.path }],
  service: { name: "FSSAI Registration in Poonamallee", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function PoonamalleeFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
