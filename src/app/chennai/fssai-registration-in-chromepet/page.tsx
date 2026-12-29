import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiChromepetPage as data } from "@/lib/clusters/fssai/chromepet";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A5 · FSSAI Registration in Chromepet (area page under L2). Primary keyword: "fssai registration in chromepet".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Chromepet",
  // Home › FSSAI Registration › Chromepet
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Chromepet", path: route.path }],
  service: { name: "FSSAI Registration in Chromepet", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function ChromepetFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
