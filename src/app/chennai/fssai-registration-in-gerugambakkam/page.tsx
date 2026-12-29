import { FoodAreaPage } from "@/components/licence/FoodAreaPage";
import { servicePage } from "@/lib/page";
import { fssaiGerugambakkamPage as data } from "@/lib/clusters/fssai/gerugambakkam";
import { licenceHref, localityRoute } from "@/lib/clusters/shared";

// L2-A10 · FSSAI Registration in Gerugambakkam (area page under L2). Primary keyword: "fssai registration in gerugambakkam".
// Goes live on its date in publish-schedule.json.
const route = localityRoute(data.id);
const page = servicePage(route.path, {
  ...data.meta,
  headline: "FSSAI Registration in Gerugambakkam",
  // Home › FSSAI Registration › Gerugambakkam
  trail: [{ name: "FSSAI Registration", path: licenceHref("L2") }, { name: "Gerugambakkam", path: route.path }],
  service: { name: "FSSAI Registration in Gerugambakkam", serviceType: "FSSAI registration and food licensing" },
});
export const metadata = page.metadata;

export default function GerugambakkamFssaiRegistrationPage() {
  return <FoodAreaPage data={data} page={page} />;
}
