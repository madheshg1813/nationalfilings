import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiIyyappanthangalPage as data } from "@/lib/clusters/fssai/iyyappanthangal";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A11 · FSSAI Registration in Iyyappanthangal (area page under L2). Primary keyword: "fssai registration in iyyappanthangal".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Iyyappanthangal",
  // Home › FSSAI Registration › Iyyappanthangal
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Iyyappanthangal", path: route.path }],
  service: { name: "FSSAI Registration in Iyyappanthangal", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function IyyappanthangalFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
