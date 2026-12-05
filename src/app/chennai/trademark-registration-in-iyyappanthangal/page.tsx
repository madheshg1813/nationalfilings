import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { trademarkIyyappanthangalPage as data } from "@/lib/clusters/tm-iyyappanthangal";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P5-A11 · Trademark Registration in Iyyappanthangal (locality page under the P5 pillar). Primary keyword: "trademark registration in iyyappanthangal".
const route = localityRoute(data.id);
const pillar = pillarRoute("P5");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "Trademark Registration in Iyyappanthangal",
  // Home › Trademark Registration › Iyyappanthangal (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Iyyappanthangal", path: route.path }],
  service: { name: "Trademark Registration in Iyyappanthangal", serviceType: "Trademark registration" },
});
export const metadata = page.metadata;

export default function IyyappanthangalTrademarkRegistrationPage() {
  return <LicencePage data={data} page={page} />;
}
