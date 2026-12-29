import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiAnakaputhurPage as data } from "@/lib/clusters/fssai/anakaputhur";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A4 · FSSAI Registration in Anakaputhur (area page under L2). Primary keyword: "fssai registration in anakaputhur".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Anakaputhur",
  // Home › FSSAI Registration › Anakaputhur
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Anakaputhur", path: route.path }],
  service: { name: "FSSAI Registration in Anakaputhur", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function AnakaputhurFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
