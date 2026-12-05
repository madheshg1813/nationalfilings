import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkPorurPage as data } from "@/lib/clusters/tm-porur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A7 · Trademark Registration in Porur (locality page under the P5 pillar). Primary keyword: "trademark registration in porur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Porur",
  // Home › Trademark Registration › Porur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Porur", path: route.path }],
  service: { name: "Trademark Registration in Porur", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function PorurTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
