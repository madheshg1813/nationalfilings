import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiPammalPage as data } from "@/lib/clusters/fssai/pammal";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A3 · FSSAI Registration in Pammal (area page under L2). Primary keyword: "fssai registration in pammal".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Pammal",
  // Home › FSSAI Registration › Pammal
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Pammal", path: route.path }],
  service: { name: "FSSAI Registration in Pammal", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function PammalFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
