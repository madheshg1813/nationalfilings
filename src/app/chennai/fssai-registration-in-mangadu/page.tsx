import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiMangaduPage as data } from "@/lib/clusters/fssai/mangadu";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A8 · FSSAI Registration in Mangadu (area page under L2). Primary keyword: "fssai registration in mangadu".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Mangadu",
  // Home › FSSAI Registration › Mangadu
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Mangadu", path: route.path }],
  service: { name: "FSSAI Registration in Mangadu", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function MangaduFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
