import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkPallavaramPage as data } from "@/lib/clusters/tm-pallavaram";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A2 · Trademark Registration in Pallavaram (locality page under the P5 pillar). Primary keyword: "trademark registration in pallavaram".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Pallavaram",
  // Home › Trademark Registration › Pallavaram (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Pallavaram", path: route.path }],
  service: { name: "Trademark Registration in Pallavaram", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function PallavaramTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
