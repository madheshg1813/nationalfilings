import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiTambaramPage as data } from "@/lib/clusters/fssai/tambaram";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A6 · FSSAI Registration in Tambaram (area page under L2). Primary keyword: "fssai registration in tambaram".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Tambaram",
  // Home › FSSAI Registration › Tambaram
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Tambaram", path: route.path }],
  service: { name: "FSSAI Registration in Tambaram", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function TambaramFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
