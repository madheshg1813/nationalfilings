import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiIyyappanthangalPage as data } from "@/lib/clusters/pf-iyyappanthangal";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A11 · PF and ESI Consultant in Iyyappanthangal (locality page under the P6 pillar). Primary keyword: "pf esi consultant in iyyappanthangal".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Iyyappanthangal",
  // Home › PF & ESI Services › Iyyappanthangal (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Iyyappanthangal", path: route.path }],
  service: { name: "PF and ESI Consultant in Iyyappanthangal", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function IyyappanthangalPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
