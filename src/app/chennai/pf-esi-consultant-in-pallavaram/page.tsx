import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiPallavaramPage as data } from "@/lib/clusters/pf-pallavaram";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A2 · PF and ESI Consultant in Pallavaram (locality page under the P6 pillar). Primary keyword: "pf esi consultant in pallavaram".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Pallavaram",
  // Home › PF & ESI Services › Pallavaram (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Pallavaram", path: route.path }],
  service: { name: "PF and ESI Consultant in Pallavaram", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function PallavaramPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
