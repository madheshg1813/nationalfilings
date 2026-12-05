import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkSriperumbudurPage as data } from "@/lib/clusters/tm-sriperumbudur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A12 · Trademark Registration in Sriperumbudur (locality page under the P5 pillar). Primary keyword: "trademark registration in sriperumbudur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Sriperumbudur",
  // Home › Trademark Registration › Sriperumbudur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Sriperumbudur", path: route.path }],
  service: { name: "Trademark Registration in Sriperumbudur", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function SriperumbudurTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
