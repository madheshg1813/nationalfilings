import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiSriperumbudurPage as data } from "@/lib/clusters/fssai/sriperumbudur";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A12 · FSSAI Registration in Sriperumbudur (area page under L2). Primary keyword: "fssai registration in sriperumbudur".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Sriperumbudur",
  // Home › FSSAI Registration › Sriperumbudur
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Sriperumbudur", path: route.path }],
  service: { name: "FSSAI Registration in Sriperumbudur", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function SriperumbudurFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
