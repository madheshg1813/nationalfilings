import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiPorurPage as data } from "@/lib/clusters/pf-porur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A7 · PF and ESI Consultant in Porur (locality page under the P6 pillar). Primary keyword: "pf esi consultant in porur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Porur",
  // Home › PF & ESI Services › Porur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Porur", path: route.path }],
  service: { name: "PF and ESI Consultant in Porur", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function PorurPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
