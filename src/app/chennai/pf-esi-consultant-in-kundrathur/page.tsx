import { LicencePage } from "@/components/licence/LicencePage";
import { servicePage } from "@/lib/page";
import { pfEsiKundrathurPage as data } from "@/lib/clusters/pf-kundrathur";
import { localityRoute, pillarRoute } from "@/lib/clusters/shared";
import { isBuilt } from "@/lib/routes";

// P6-A1 · PF and ESI Consultant in Kundrathur (locality page under the P6 pillar). Primary keyword: "pf esi consultant in kundrathur".
const route = localityRoute(data.id);
const pillar = pillarRoute("P6");
const page = servicePage(route.path, {
  ...data.meta,
  headline: "PF & ESI Consultant in Kundrathur",
  // Home › PF & ESI Services › Kundrathur (the pillar crumb only once the pillar is in the build)
  trail: [...(isBuilt(pillar.path) ? [{ name: pillar.label, path: pillar.path }] : []), { name: "Kundrathur", path: route.path }],
  service: { name: "PF and ESI Consultant in Kundrathur", serviceType: "PF and ESI compliance" },
});
export const metadata = page.metadata;

export default function KundrathurPfEsiConsultantPage() {
  return <LicencePage data={data} page={page} />;
}
