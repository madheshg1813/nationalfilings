import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkAnakaputhurPage as data } from "@/lib/clusters/tm-anakaputhur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A4 · Trademark Registration in Anakaputhur (locality page under the P5 pillar). Primary keyword: "trademark registration in anakaputhur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Anakaputhur",
  // Home › Trademark Registration › Anakaputhur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Anakaputhur", path: route.path }],
  service: { name: "Trademark Registration in Anakaputhur", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function AnakaputhurTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
