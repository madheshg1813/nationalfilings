import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkKundrathurPage as data } from "@/lib/clusters/tm-kundrathur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A1 · Trademark Registration in Kundrathur (locality page under the P5 pillar). Primary keyword: "trademark registration in kundrathur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Kundrathur",
  // Home › Trademark Registration › Kundrathur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Kundrathur", path: route.path }],
  service: { name: "Trademark Registration in Kundrathur", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function KundrathurTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
