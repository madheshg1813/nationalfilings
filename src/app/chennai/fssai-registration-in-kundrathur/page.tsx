import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiKundrathurPage as data } from "@/lib/clusters/fssai/kundrathur";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A1 · FSSAI Registration in Kundrathur (area page under L2). Primary keyword: "fssai registration in kundrathur".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Kundrathur",
  // Home › FSSAI Registration › Kundrathur
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Kundrathur", path: route.path }],
  service: { name: "FSSAI Registration in Kundrathur", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function KundrathurFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
